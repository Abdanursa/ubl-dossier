"""Preview the site with the same security headers a real host sends.

Usage: python tools/serve.py [--port 8000]
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        for line in (SITE / "_headers").read_text("utf-8").splitlines()[1:]:
            if ":" in line:
                name, value = line.split(":", 1)
                self.send_header(name.strip(), value.strip())
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Preview the site locally.")
    parser.add_argument("--port", type=int, default=8000)
    port = parser.parse_args().port
    print(f"Open http://localhost:{port}  (Ctrl+C to stop)", flush=True)
    try:
        ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=str(SITE))).serve_forever()
    except KeyboardInterrupt:
        pass
