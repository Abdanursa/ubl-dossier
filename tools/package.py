"""Make dist/site.zip, ready to upload and extract on any web host.

Usage: python tools/package.py
"""
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"

if subprocess.run([sys.executable, str(ROOT / "tools/check.py")]).returncode:
    sys.exit("Fix the problems above first. No package was made.")
target = ROOT / "dist/site.zip"
target.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
    for path in sorted(p for p in SITE.rglob("*") if p.is_file()):
        archive.write(path, path.relative_to(SITE).as_posix())
print(f"Made  {target} ({target.stat().st_size / 1e6:.1f} MB)")
