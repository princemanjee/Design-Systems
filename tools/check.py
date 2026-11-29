"""Check that README.md, docs/ and the explorer are complete and consistent with the zips.

    python -I tools/check.py

Fails (exit 1) if any zip lacks a docs page, a cover image, live previews or a
README row, if a download link does not point at its zip, or if a relative path
the explorer uses does not exist.
"""
from __future__ import annotations

import json
import re
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
RAW = "https://github.com/princemanjee/Design-Systems/raw/main/"


def main() -> int:
    errors: list[str] = []
    zips = sorted(p.name for p in ROOT.glob("*.zip"))
    data = json.loads((DOCS / "data" / "systems.json").read_text(encoding="utf-8"))
    js = (DOCS / "data" / "systems.js").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    index = (DOCS / "README.md").read_text(encoding="utf-8")

    if sorted(s["zip"] for s in data) != zips:
        errors.append(f"systems.json zips {sorted(s['zip'] for s in data)} != repo zips {zips}")
    if json.loads(js[js.index("=") + 1:].strip().rstrip(";")) != data:
        errors.append("docs/data/systems.js differs from systems.json")
    for name in ("index.html", ".nojekyll"):
        if not (DOCS / name).exists():
            errors.append(f"docs/{name} missing")

    for s in data:
        n = s["name"]
        if s["download"] != RAW + urllib.parse.quote(s["zip"]):
            errors.append(f"{n}: download link {s['download']}")
        for rel in (s["preview"], s["cover"]):
            if not (DOCS / rel).is_file():
                errors.append(f"{n}: missing docs/{rel}")
        for c in s["components"]:
            if c.get("live") and not (DOCS / c["live"]).is_file():
                errors.append(f"{n}: missing docs/{c['live']}")
        if not any(c.get("live") for c in s["components"]):
            errors.append(f"{n}: no live component previews")
        page = DOCS / "systems" / f"{s['slug']}.md"
        if not page.is_file():
            errors.append(f"{n}: missing {page.relative_to(ROOT)}")
        elif s["download"] not in page.read_text(encoding="utf-8"):
            errors.append(f"{n}: docs page lacks the download link")
        if f"(systems/{s['slug']}.md)" not in index:
            errors.append(f"{n}: not in docs/README.md")
        if f"]({urllib.parse.quote(s['zip'])})" not in readme or f"(docs/systems/{s['slug']}.md)" not in readme:
            errors.append(f"{n}: README.md row incomplete")
        if not s["swatches"] or not s["colors"]:
            errors.append(f"{n}: no palette")

    html = (DOCS / "index.html").read_text(encoding="utf-8")
    html = re.sub(r"<script>.*?</script>", "", html, flags=re.S)  # inline code builds its paths from systems.json, checked above
    for src in re.findall(r'(?:src|href)="([^"#:]+)"', html):
        if not (DOCS / src).exists():
            errors.append(f"index.html references missing {src}")

    for e in errors:
        print("FAIL", e)
    print(f"{len(data)} systems checked, {len(errors)} problems")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
