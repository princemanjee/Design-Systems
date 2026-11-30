"""Build the README, the docs library and the GitHub Pages explorer from the zips.

Run from the repository root:

    python -I tools/build.py            # generate everything
    python -I tools/build.py --shots    # also re-render the cover screenshots (needs Chrome or Edge)

Every zip in the repository root is one design system. Each is unpacked into
.work/ (gitignored), read, and turned into:

    README.md                       the collection overview and download table
    docs/README.md                  the docs library index
    docs/systems/<slug>.md          one documentation page per system
    docs/data/systems.json          the data the explorer reads
    docs/live/<slug>/...            the system's own files plus live.html wrappers for every preview
    docs/previews/<slug>.png        the system's own Cover preview, rendered (with --shots)
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import urllib.parse
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORK = ROOT / ".work"
DOCS = ROOT / "docs"
REPO = "princemanjee/Design-Systems"
RAW = f"https://github.com/{REPO}/raw/main/"
BLOB = f"https://github.com/{REPO}/blob/main/"
PAGES = "https://princemanjee.github.io/Design-Systems/"
REACT = [
    "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
    "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
]
# Google Tag Manager tag, put first in the <head> of every published HTML page (docs/index.html carries it by hand).
GTM_ID = "GTM-PP83SZB6"
GTM = (
    f'<script async src="https://www.googletagmanager.com/gtm.js?id={GTM_ID}"></script>\n'
    "<script>\n"
    "window.dataLayer = window.dataLayer || [];\n"
    "function gtag(){dataLayer.push(arguments);}\n"
    "gtag('js', new Date());\n"
    "</script>"
)


def add_gtm(html: str) -> str:
    """Put the GTM tag first in <head>, once; a fragment with no <head> gets it before its content."""
    if GTM_ID in html:
        return html
    m = re.search(r"<head(\s[^>]*)?>", html, re.I)
    if m:
        return html[:m.end()] + "\n" + GTM + html[m.end():]
    lead = re.match(r"\A\s*(<!--\s*@dsCard[^>]*-->\s*)?", html)
    return html[:lead.end()] + GTM + "\n" + html[lead.end():]

# One line per system, condensed from the opening of each system's own README.
TAGLINES = {
    "Aurora Mesh": "A mesh of neighbouring hues glowing into each other, seen through light veils.",
    "Branded Prism Design Example": "The branded Prism language of princerehman.com: frosted skeuomorphic glass and a royal-blue glow over deep navy.",
    "Chicago 2026": "A civic theme built on the colours, typefaces and flag symbolism of the Chicago Design System style guide.",
    "Claymorphic": "Puffy clay: thick, soft, inflated objects in a coloured room.",
    "Cyberpunk": "The neon rim and its glow, on a night that makes neon possible.",
    "Dark Luxury": "Depth: layers receding into black, trimmed in gold.",
    "Glass Design System": "Coloured light passing through frosted panes.",
    "Hyperreal 3D": "Light on physical objects: every panel, card and control is a slab with visible depth in a lit studio.",
    "Neo Brutalist": "The ink border and the hard offset shadow: flat colour, thick lines, nothing blurred.",
    "Neomorphic": "Soft extrusion: everything moulded from one matte ground and modelled only by light.",
    "Organic": "Soft blobs, uneven rounding and paper fibre: shapes that look grown or cut by hand.",
    "Prism": "Thick bevelled glass in a graded room under two coloured lights: deep, wet and lit.",
    "Soft Luxe": "Quiet, warm, expensive paper with one metallic glint on each edge.",
    "Terminal": "Phosphor and scanlines: one colour of light at three brightnesses on one black.",
}

SWATCH_PRIORITY = [
    "bg", "background", "surface-1", "surface", "text", "primary", "accent",
    "accent-royal", "accent-emerald", "star-red", "flag-blue", "black", "white",
    "lake-michigan", "success", "warning", "danger",
]


def slugify(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def unpack(zpath: Path) -> Path:
    dest = WORK / zpath.stem
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    with zipfile.ZipFile(zpath) as z:
        for info in z.infolist():
            target = (dest / info.filename).resolve()
            if not str(target).startswith(str(dest.resolve())):
                raise SystemExit(f"unsafe path in {zpath.name}: {info.filename}")
        z.extractall(dest)
    tops = [p for p in dest.iterdir() if p.is_dir()]
    if len(tops) != 1:
        raise SystemExit(f"{zpath.name}: expected one top folder, found {tops}")
    return tops[0]


def load(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def resolve_colors(tokens: dict) -> tuple[list[dict], list[dict]]:
    """Return themes and the colour tokens with a resolved value per theme."""
    themes = tokens["color"]["themes"]
    ids = [t["id"] for t in themes]
    raw = {t["name"]: t for t in tokens["color"]["tokens"]}

    def value(name: str, theme: str, depth: int = 0) -> str:
        v = raw[name]["value"]
        if isinstance(v, dict):
            v = v.get(theme, next(iter(v.values())))
        m = re.fullmatch(r"\{([^}]+)\}", str(v).strip())
        if m and m.group(1) in raw and depth < 10:
            return value(m.group(1), theme, depth + 1)
        return str(v)

    out = []
    for t in tokens["color"]["tokens"]:
        out.append({
            "name": t["name"],
            "usage": t.get("usage", ""),
            "values": {tid: value(t["name"], tid) for tid in ids},
        })
    return themes, out


def pick_swatches(colors: list[dict], n: int = 8) -> list[str]:
    names = [c["name"] for c in colors]
    chosen = [p for p in SWATCH_PRIORITY if p in names]
    for c in colors:
        if len(chosen) >= n:
            break
        nm = c["name"]
        if nm not in chosen and not nm.startswith("on-") and not re.search(r"shadow|edge|highlight|veil", nm):
            chosen.append(nm)
    return chosen[:n]


def readme_body(text: str) -> tuple[str, str]:
    """Split a system README into (intro paragraph, the rest with headings demoted one level)."""
    text = text.replace("\r\n", "\n").strip()
    text = re.sub(r"\A# [^\n]*\n+", "", text)
    parts = text.split("\n\n", 1)
    intro = parts[0].strip()
    rest = parts[1] if len(parts) > 1 else ""
    rest = re.sub(r"^(#{1,5}) ", lambda m: "#" + m.group(1) + " ", rest, flags=re.M)
    return intro, rest.strip()


def usage_section(sys_name: str, ns: str, react: bool, has_js: bool, assets: list[str], has_dts: bool) -> str:
    lines = [
        f"1. Download [`{sys_name}.zip`]({RAW}{urllib.parse.quote(sys_name)}.zip) and unzip it next to your page.",
        "2. Load the tokens, then the component styles:",
        "",
        "```html",
        '<link rel="stylesheet" href="tokens.css">',
        '<link rel="stylesheet" href="components/bundle.css">',
    ]
    if react:
        lines += [f'<script src="{u}"></script>' for u in REACT]
    if has_js:
        lines.append('<script src="components/bundle.js"></script>')
    lines += ["```", ""]
    if has_js:
        lines.append(
            f"3. The components are on `window.{ns}`"
            + (" and render with React 18." if react else ".")
            + " Every component's props are in `api/components/<Name>.md`"
            + (" and the types in `components/index.d.ts`." if has_dts else ".")
        )
    else:
        lines.append(
            "3. The components are plain CSS classes; copy the markup from each `components/<Name>/preview.html` "
            "and read the props and states in `api/components/<Name>.md`."
        )
    lines.append("4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.")
    if assets:
        lines.append(f"5. Bundled assets: {', '.join('`assets/' + a + '/`' for a in assets)}.")
    return "\n".join(lines)


def md_escape(s: str) -> str:
    return str(s).replace("|", "\\|").replace("\n", " ")


def build_live(sys_dir: Path, slug: str, react: bool, has_js: bool) -> list[str]:
    """Copy the system's files into docs/live/<slug> and wrap every preview so it runs standalone."""
    dest = DOCS / "live" / slug
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(sys_dir, dest)
    head = [
        '<link rel="stylesheet" href="../../tokens.css">',
        '<link rel="stylesheet" href="../bundle.css">',
    ]
    if react:
        head += [f'<script src="{u}"></script>' for u in REACT]
    if has_js:
        head.append('<script src="../bundle.js"></script>')
    inject = "\n".join(head)
    wrapped = []
    for prev in sorted((dest / "components").glob("*/preview.html")):
        html = prev.read_text(encoding="utf-8")
        html = re.sub(r"\A\s*<!--\s*@dsCard[^>]*-->\s*", "", html)
        if re.search(r"<head[^>]*>", html, re.I):
            html = re.sub(r"(<head[^>]*>)", lambda m: m.group(1) + "\n" + inject, html, count=1, flags=re.I)
        else:
            html = (
                '<!doctype html>\n<html>\n<head>\n<meta charset="utf-8">\n'
                f'<meta name="viewport" content="width=device-width,initial-scale=1">\n{inject}\n</head>\n'
                f"<body>\n{html}\n</body>\n</html>\n"
            )
        (prev.parent / "live.html").write_text(html, encoding="utf-8")
        wrapped.append(prev.parent.name)
    for page in dest.rglob("*.htm*"):
        if page.suffix.lower() in (".html", ".htm"):
            page.write_text(add_gtm(page.read_text(encoding="utf-8")), encoding="utf-8")
    return wrapped


def browser() -> str | None:
    for p in [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        shutil.which("chrome") or "", shutil.which("chromium") or "", shutil.which("google-chrome") or "",
    ]:
        if p and Path(p).exists():
            return p
    return None


def shoot(exe: str, page: Path, out: Path, width: int = 960, height: int = 288) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    profile = WORK / "_chrome-profile"
    subprocess.run([
        exe, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
        f"--user-data-dir={profile}", f"--window-size={width},{height}",
        "--virtual-time-budget=6000", f"--screenshot={out}", page.resolve().as_uri(),
    ], check=True, capture_output=True, timeout=120)


def main() -> None:
    shots = "--shots" in sys.argv
    zips = sorted(ROOT.glob("*.zip"), key=lambda p: p.stem.lower())
    if not zips:
        raise SystemExit("no zips in the repository root")
    (DOCS / "systems").mkdir(parents=True, exist_ok=True)
    (DOCS / "data").mkdir(parents=True, exist_ok=True)
    exe = browser() if shots else None
    if shots and not exe:
        raise SystemExit("--shots needs Chrome or Edge")

    systems = []
    for z in zips:
        name = z.stem
        slug = slugify(name)
        sd = unpack(z)
        manifest = load(sd / "manifest.json")
        tokens = load(sd / "tokens.json")
        intro, guide = readme_body((sd / "README.md").read_text(encoding="utf-8"))
        themes, colors = resolve_colors(tokens)
        libs = [l["name"] for l in manifest.get("libraries", [])]
        react = "react" in libs
        has_js = (sd / "components" / "bundle.js").exists()
        assets = sorted(p.name for p in (sd / "assets").iterdir() if p.is_dir()) if (sd / "assets").exists() else []
        comps = manifest.get("components", [])
        ns = manifest.get("namespace", "")
        wrapped = build_live(sd, slug, react, has_js)
        type_ = tokens.get("type", {})
        styles = [dict(s, group=g.get("name", "")) for g in type_.get("groups", []) for s in g.get("styles", [])]
        scales = {}
        for key in ("spacing", "radius"):
            if isinstance(tokens.get(key), dict):
                scales[key] = [{"name": t["name"], "value": t["value"], "usage": t.get("usage", "")} for t in tokens[key]["tokens"]]

        if shots:
            cover = DOCS / "live" / slug / "components" / "Cover" / "live.html"
            shoot(exe, cover, DOCS / "previews" / f"{slug}.png")

        zip_url = RAW + urllib.parse.quote(z.name)
        info = {
            "name": name,
            "folder": sd.name,
            "slug": slug,
            "tagline": TAGLINES.get(name, intro.split(". ")[0] + "."),
            "intro": intro,
            "zip": z.name,
            "download": zip_url,
            "size": z.stat().st_size,
            "docs": f"{BLOB}docs/systems/{slug}.md",
            "preview": f"previews/{slug}.png",
            "cover": f"live/{slug}/components/Cover/live.html",
            "namespace": ns,
            "runtime": "React 18" if react else ("Vanilla JS" if has_js else "CSS only"),
            "themes": themes,
            "branded": name in ("Branded Prism Design Example", "Chicago 2026"),
            "families": type_.get("families", {}),
            "styles": styles,
            "scales": scales,
            "swatches": pick_swatches(colors),
            "colors": colors,
            "components": [
                dict(c, live=f"live/{slug}/components/{c['name']}/live.html" if c["name"] in wrapped else None)
                for c in comps
            ],
            "assets": assets,
            "types": (sd / "components" / "index.d.ts").exists(),
        }
        systems.append(info)
        write_system_page(info, guide, react, has_js)
        print(f"{name}: {len(comps)} components, {len(colors)} colours, {len(wrapped)} live previews")

    public = [{k: v for k, v in s.items() if k != "intro"} | {"intro": s["intro"]} for s in systems]
    (DOCS / "data" / "systems.json").write_text(json.dumps(public, indent=1, ensure_ascii=False), encoding="utf-8")
    # The same data as a script, so index.html also works when opened straight from disk.
    js = json.dumps(public, ensure_ascii=False).replace("</", "<\\/")
    (DOCS / "data" / "systems.js").write_text(f"window.DESIGN_SYSTEMS = {js};\n", encoding="utf-8")
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    write_docs_index(systems)
    write_readme(systems)


def write_system_page(s: dict, guide: str, react: bool, has_js: bool) -> None:
    themes = s["themes"]
    L = [
        f"# {s['name']}",
        "",
        f"> {s['tagline']}",
        "",
        f"**[Download {s['zip']}]({s['download']})** ({s['size'] // 1024} KB) · "
        f"[Open in the explorer]({PAGES}#{s['slug']}) · [All design systems](../README.md)",
        "",
        f"![{s['name']} cover](../{s['preview']})",
        "",
        s["intro"],
        "",
        "## At a glance",
        "",
        "| | |",
        "|---|---|",
        f"| Folder in the zip | `{s['folder']}/` |",
        f"| Themes | {', '.join(t['name'] for t in themes)} |",
        f"| Components | {len(s['components'])} |",
        f"| Runtime | {s['runtime']}" + (f", global `window.{s['namespace']}`" if has_js else "") + " |",
        f"| Colour tokens | {len(s['colors'])} |",
        f"| Type families | {', '.join('`' + k + '`' for k in s['families'])} |",
    ]
    if s["assets"]:
        L.append(f"| Assets | {', '.join(s['assets'])} |")
    L += ["", "## How to use it", "", usage_section(s["name"], s["namespace"], react, has_js, s["assets"], s["types"]), ""]

    L += ["## Palette", "", "Values as shipped in `tokens.json` (references resolved).", ""]
    L.append("| Token | " + " | ".join(t["name"] for t in themes) + " | Use |")
    L.append("|---|" + "---|" * len(themes) + "---|")
    for c in s["colors"]:
        L.append(f"| `{c['name']}` | " + " | ".join(f"`{md_escape(c['values'][t['id']])}`" for t in themes) + f" | {md_escape(c['usage'])} |")
    L.append("")

    L += ["## Typography", "", "| Family | Stack |", "|---|---|"]
    for k, v in s["families"].items():
        L.append(f"| `{k}` | {md_escape(v)} |")
    if s["styles"]:
        L += ["", "| Style | Size / leading | Weight | Family | Use |", "|---|---|---|---|---|"]
        for st in s["styles"]:
            L.append(
                f"| `{st.get('name', '')}` | {st.get('fontSize', '')} / {st.get('lineHeight', '')} | "
                f"{st.get('fontWeight', '')} | {st.get('family', '')} | {md_escape(st.get('usage', ''))} |"
            )
    L.append("")

    for key, title in (("spacing", "Spacing"), ("radius", "Radii")):
        if s["scales"].get(key):
            L += [f"## {title}", "", "| Token | Value | Use |", "|---|---|---|"]
            for t in s["scales"][key]:
                L.append(f"| `{t['name']}` | `{md_escape(t['value'])}` | {md_escape(t['usage'])} |")
            L.append("")

    L += ["## Components", "", "| Component | Group | What it is |", "|---|---|---|"]
    for c in s["components"]:
        L.append(f"| **{c['name']}** | {c.get('group', '')} | {md_escape(c.get('summary', ''))} |")
    L += ["", f"Props for each component are in `{s['folder']}/api/components/<Name>.md` inside the zip; "
          f"a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer]({PAGES}#{s['slug']}).", ""]

    if guide:
        L += ["## Design guide", "", "The system's own guide, as shipped in its `README.md`.", "", guide, ""]
    (DOCS / "systems" / f"{s['slug']}.md").write_text("\n".join(L), encoding="utf-8")


def write_docs_index(systems: list[dict]) -> None:
    L = [
        "# Design Systems docs library",
        "",
        f"One page per design system, generated from what each zip contains. Browse them visually in the [explorer]({PAGES}).",
        "",
        "| System | What it is | Themes | Components | Runtime |",
        "|---|---|---|---|---|",
    ]
    for s in systems:
        L.append(
            f"| [{s['name']}](systems/{s['slug']}.md) | {md_escape(s['tagline'])} | "
            f"{', '.join(t['name'] for t in s['themes'])} | {len(s['components'])} | {s['runtime']} |"
        )
    L += [
        "",
        "## What every system contains",
        "",
        "- `README.md`: the design guide (idea, colour, materials, type, modes, voice, do-nots).",
        "- `tokens.css` and `tokens.json`: every colour, type, spacing, radius and shadow value, per theme, with usage notes.",
        "- `components/bundle.css` (and `bundle.js` where the system ships components as code).",
        "- `components/<Name>/preview.html`: a rendered example of each component in every state.",
        "- `api/`: the props and usage reference for each component and for the tokens.",
        "- `manifest.json`: the component list, groups and runtime libraries.",
        "",
        "## Regenerating",
        "",
        "Everything in `docs/` and the root `README.md` is generated by `tools/build.py` from the zips. "
        "Add or replace a zip in the repository root and run `python -I tools/build.py --shots`.",
        "",
    ]
    (DOCS / "README.md").write_text("\n".join(L), encoding="utf-8")


def write_readme(systems: list[dict]) -> None:
    L = [
        "# Design Systems",
        "",
        f"A collection of {len(systems)} complete, downloadable design systems by Prince Rehman Manjee. "
        "Each one is a self-contained zip: a design guide, colour/type/spacing tokens for every theme, a component "
        "library with rendered previews, and an API reference for every component.",
        "",
        f"**[Explore them live]({PAGES})** · [Docs library](docs/README.md)",
        "",
        "Most of the systems are members of one family: they share a single control surface, the Prism control panel "
        "(mode, mixing model, hue, contrast, swatches and palettes), and nothing else. Set the hue and the whole system "
        "re-colours while keeping its contrast targets.",
        "",
        "## The systems",
        "",
        "| | System | What it is | Themes | Components | Download |",
        "|---|---|---|---|---|---|",
    ]
    for s in systems:
        L.append(
            f"| <img src=\"docs/{s['preview']}\" width=\"160\" alt=\"\"> | [**{s['name']}**](docs/systems/{s['slug']}.md) | "
            f"{md_escape(s['tagline'])} | {', '.join(t['name'] for t in s['themes'])} | {len(s['components'])} | "
            f"[{s['zip']}]({urllib.parse.quote(s['zip'])}) ({s['size'] // 1024} KB) |"
        )
    L += [
        "",
        "## Using a system",
        "",
        "1. Download its zip from the table above (or the Download button in the explorer) and unzip it.",
        "2. Load `tokens.css`, then `components/bundle.css`; for systems that ship components as code, load React 18 "
        "(where the system needs it) and `components/bundle.js`.",
        "3. Build from the components and from tokens only. Each system's page in the [docs library](docs/README.md) "
        "lists its palette, type, spacing, components and the exact tags to load.",
        "",
        "## Repository layout",
        "",
        "```",
        "*.zip              the design systems, one per file",
        "docs/              the GitHub Pages site (index.html) and the docs library",
        "  systems/*.md     one documentation page per system",
        "  live/<slug>/     each system's own files, with runnable previews",
        "  previews/*.png   each system's cover, rendered from its own Cover preview",
        "tools/build.py     regenerates README.md and docs/ from the zips",
        "```",
        "",
        "## Regenerating the docs and site",
        "",
        "```",
        "python -I tools/build.py --shots",
        "```",
        "",
        "`--shots` re-renders the cover images with headless Chrome or Edge. Zips are unpacked into `.work/`, which is gitignored.",
        "",
    ]
    (ROOT / "README.md").write_text("\n".join(L), encoding="utf-8")


if __name__ == "__main__":
    main()
