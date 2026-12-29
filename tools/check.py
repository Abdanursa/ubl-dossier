"""Check the site before publishing. Needs only Python 3.9 or later.

Usage: python tools/check.py            local checks
       python tools/check.py --links    also test every external link
"""
import json
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
errors, external = [], set()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.ids = path, set()
        self.feed(path.read_text("utf-8"))

    def fail(self, text):
        errors.append(f"{self.path.name}:{self.getpos()[0]} {text}")

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids:
                self.fail(f"duplicate id '{a['id']}'")
            self.ids.add(a["id"])
        if tag == "img" and "alt" not in a:
            self.fail("image has no alt text")
        if tag == "script" and not a.get("src"):
            self.fail("inline script: the security policy will block it")
        if a.get("target") == "_blank" and "noopener" not in (a.get("rel") or ""):
            self.fail("target=_blank without rel=noopener")
        for url in filter(None, (a.get("href"), a.get("src"))):
            parts = urlsplit(url)
            if parts.scheme in ("http", "https"):
                if tag == "a":
                    external.add(url)
                if parts.scheme == "http":
                    self.fail(f"insecure link {url}")
            elif parts.scheme or not parts.path or url == "/":
                continue
            elif parts.path.startswith("/"):
                self.fail(f"'{url}' starts with /, which breaks in subfolders")
            elif not (self.path.parent / parts.path).is_file():
                self.fail(f"missing file '{url}'")


def test_link(url):
    """Return (url, status). 401, 403 and 429 mean the site refuses robots."""
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; link-check/1.0)"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return url, response.status
    except urllib.error.HTTPError as error:
        return url, error.code
    except Exception as error:
        return url, str(error)


def main():
    pages = [Page(p) for p in sorted(SITE.glob("*.html"))]

    portrait = (SITE / "assets/js/portrait.js").read_text("utf-8")
    values = re.search(r"PTS=\[([\d,]+)\]", portrait)
    points = len(values[1].split(",")) / 3 if values else 0
    if points != 2977:
        errors.append(f"portrait.js has {points:g} lights, expected 2977")

    index = (SITE / "index.html").read_text("utf-8")
    if "not a website of the FBI" not in index:
        errors.append("index.html: the opening notice no longer says the site is unofficial")
    if 'href="legal.html"' not in index:
        errors.append("index.html: no link to the legal page")
    if "Robert J. Fisch" not in (SITE / "legal.html").read_text("utf-8"):
        errors.append("legal.html: the credit required by the South Tower photo is missing")

    # The same security policy is written in three files. Keep them equal.
    policies = {
        re.search(r"Content-Security-Policy: (.+)", (SITE / "_headers").read_text("utf-8"))[1],
        re.search(r'Content-Security-Policy "(.+)"', (SITE / ".htaccess").read_text("utf-8"))[1],
        json.loads((ROOT / "vercel.json").read_text("utf-8"))["headers"][0]["headers"][0]["value"],
    }
    if len(policies) != 1:
        errors.append("security policy differs between _headers, .htaccess and vercel.json")

    if "--links" in sys.argv:
        with ThreadPoolExecutor(8) as pool:
            for url, status in pool.map(test_link, sorted(external)):
                if status in (401, 403, 429):
                    print(f"note  {status} {url} (refuses robots, open it yourself)")
                elif status != 200:
                    errors.append(f"broken link {status} {url}")

    for error in errors:
        print("FAIL ", error)
    if not errors:
        print(f"OK    {len(pages)} pages, 2,977 lights, {len(external)} external links{' tested' if '--links' in sys.argv else ' found'}")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
