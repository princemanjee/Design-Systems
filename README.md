# Design Systems

A collection of 14 complete, downloadable design systems by Prince Rehman Manjee. Each one is a self-contained zip: a design guide, colour/type/spacing tokens for every theme, a component library with rendered previews, and an API reference for every component.

**[Explore them live](https://princemanjee.github.io/Design-Systems/)** · [Docs library](docs/README.md)

Most of the systems are members of one family: they share a single control surface, the Prism control panel (mode, mixing model, hue, contrast, swatches and palettes), and nothing else. Set the hue and the whole system re-colours while keeping its contrast targets.

## The systems

| | System | What it is | Themes | Components | Download |
|---|---|---|---|---|---|
| <img src="docs/previews/aurora-mesh.png" width="160" alt=""> | [**Aurora Mesh**](docs/systems/aurora-mesh.md) | A mesh of neighbouring hues glowing into each other, seen through light veils. | Light, Dark, Hybrid | 23 | [Aurora Mesh.zip](Aurora%20Mesh.zip) (225 KB) |
| <img src="docs/previews/branded-prism-design-example.png" width="160" alt=""> | [**Branded Prism Design Example**](docs/systems/branded-prism-design-example.md) | The branded Prism language of princerehman.com: frosted skeuomorphic glass and a royal-blue glow over deep navy. | Dark, Light, Hybrid, Neomorphic | 22 | [Branded Prism Design Example.zip](Branded%20Prism%20Design%20Example.zip) (1183 KB) |
| <img src="docs/previews/chicago-2026.png" width="160" alt=""> | [**Chicago 2026**](docs/systems/chicago-2026.md) | A civic theme built on the colours, typefaces and flag symbolism of the Chicago Design System style guide. | Lakefront, Night Skyline | 7 | [Chicago 2026.zip](Chicago%202026.zip) (82 KB) |
| <img src="docs/previews/claymorphic.png" width="160" alt=""> | [**Claymorphic**](docs/systems/claymorphic.md) | Puffy clay: thick, soft, inflated objects in a coloured room. | Light, Dark, Hybrid | 23 | [Claymorphic.zip](Claymorphic.zip) (226 KB) |
| <img src="docs/previews/cyberpunk.png" width="160" alt=""> | [**Cyberpunk**](docs/systems/cyberpunk.md) | The neon rim and its glow, on a night that makes neon possible. | Dark | 22 | [Cyberpunk.zip](Cyberpunk.zip) (203 KB) |
| <img src="docs/previews/dark-luxury.png" width="160" alt=""> | [**Dark Luxury**](docs/systems/dark-luxury.md) | Depth: layers receding into black, trimmed in gold. | Dark | 22 | [Dark Luxury.zip](Dark%20Luxury.zip) (201 KB) |
| <img src="docs/previews/glass-design-system.png" width="160" alt=""> | [**Glass Design System**](docs/systems/glass-design-system.md) | Coloured light passing through frosted panes. | Light, Dark, Hybrid | 32 | [Glass Design System.zip](Glass%20Design%20System.zip) (478 KB) |
| <img src="docs/previews/hyperreal-3d.png" width="160" alt=""> | [**Hyperreal 3D**](docs/systems/hyperreal-3d.md) | Light on physical objects: every panel, card and control is a slab with visible depth in a lit studio. | Light, Dark, Hybrid | 23 | [Hyperreal 3D.zip](Hyperreal%203D.zip) (233 KB) |
| <img src="docs/previews/neo-brutalist.png" width="160" alt=""> | [**Neo Brutalist**](docs/systems/neo-brutalist.md) | The ink border and the hard offset shadow: flat colour, thick lines, nothing blurred. | Light, Dark, Hybrid (dusk) | 22 | [Neo Brutalist.zip](Neo%20Brutalist.zip) (233 KB) |
| <img src="docs/previews/neomorphic.png" width="160" alt=""> | [**Neomorphic**](docs/systems/neomorphic.md) | Soft extrusion: everything moulded from one matte ground and modelled only by light. | Light, Dark, Hybrid | 23 | [Neomorphic.zip](Neomorphic.zip) (220 KB) |
| <img src="docs/previews/organic.png" width="160" alt=""> | [**Organic**](docs/systems/organic.md) | Soft blobs, uneven rounding and paper fibre: shapes that look grown or cut by hand. | Light, Dark, Hybrid | 22 | [Organic.zip](Organic.zip) (253 KB) |
| <img src="docs/previews/prism.png" width="160" alt=""> | [**Prism**](docs/systems/prism.md) | Thick bevelled glass in a graded room under two coloured lights: deep, wet and lit. | Light, Dark, Hybrid, Neo | 23 | [Prism.zip](Prism.zip) (243 KB) |
| <img src="docs/previews/soft-luxe.png" width="160" alt=""> | [**Soft Luxe**](docs/systems/soft-luxe.md) | Quiet, warm, expensive paper with one metallic glint on each edge. | Light, Dark, Hybrid | 22 | [Soft Luxe.zip](Soft%20Luxe.zip) (238 KB) |
| <img src="docs/previews/terminal.png" width="160" alt=""> | [**Terminal**](docs/systems/terminal.md) | Phosphor and scanlines: one colour of light at three brightnesses on one black. | Dark | 22 | [Terminal.zip](Terminal.zip) (215 KB) |

## Using a system

1. Download its zip from the table above (or the Download button in the explorer) and unzip it.
2. Load `tokens.css`, then `components/bundle.css`; for systems that ship components as code, load React 18 (where the system needs it) and `components/bundle.js`.
3. Build from the components and from tokens only. Each system's page in the [docs library](docs/README.md) lists its palette, type, spacing, components and the exact tags to load.

## Repository layout

```
*.zip              the design systems, one per file
docs/              the GitHub Pages site (index.html) and the docs library
  systems/*.md     one documentation page per system
  live/<slug>/     each system's own files, with runnable previews
  previews/*.png   each system's cover, rendered from its own Cover preview
tools/build.py     regenerates README.md and docs/ from the zips
```

## Regenerating the docs and site

```
python -I tools/build.py --shots
```

`--shots` re-renders the cover images with headless Chrome or Edge. Zips are unpacked into `.work/`, which is gitignored.
