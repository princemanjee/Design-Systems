# Branded Prism Design Example

> The branded Prism language of princerehman.com: frosted skeuomorphic glass and a royal-blue glow over deep navy.

**[Download Branded Prism Design Example.zip](https://github.com/princemanjee/Design-Systems/raw/main/Branded%20Prism%20Design%20Example.zip)** (1183 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#branded-prism-design-example) · [All design systems](../README.md)

![Branded Prism Design Example cover](../previews/branded-prism-design-example.png)

Prism is the design language of princerehman.com, the personal-brand portal of P. R. Manjee. It is skeuomorphic glass: thick frosted surfaces with wet bevel highlights and a royal-blue glow over a deep navy gradient, with a matte, sand-colored neomorphic alternative. Build every page from the primitives below and every value from a token.

## At a glance

| | |
|---|---|
| Folder in the zip | `Prism Design/` |
| Themes | Dark, Light, Hybrid, Neomorphic |
| Components | 22 |
| Runtime | CSS only |
| Colour tokens | 30 |
| Type families | `display`, `body`, `ui`, `mono` |
| Assets | Icons, Logos |

## How to use it

1. Download [`Branded Prism Design Example.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Branded%20Prism%20Design%20Example.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
```

3. The components are plain CSS classes; copy the markup from each `components/<Name>/preview.html` and read the props and states in `api/components/<Name>.md`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.
5. Bundled assets: `assets/Icons/`, `assets/Logos/`.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Dark | Light | Hybrid | Neomorphic | Use |
|---|---|---|---|---|---|
| `bg-1` | `oklch(0.135 0.052 271)` | `oklch(0.985 0.005 250)` | `oklch(0.400 0.030 260)` | `oklch(0.91 0.06 85)` | First stop of the body background gradient (135deg, bg-1 to bg-4). Page ground behind every glass surface. |
| `bg-2` | `oklch(0.210 0.052 263)` | `oklch(0.955 0.015 250)` | `oklch(0.450 0.028 250)` | `oklch(0.83 0.07 82)` | Second gradient stop. Also the base of the popover surface: floating menus (nav dropdown, mobile nav panel, Prism panel) use bg-2 at 95% so content behind them is occluded. |
| `bg-3` | `oklch(0.190 0.067 265)` | `oklch(0.970 0.010 220)` | `oklch(0.420 0.040 270)` | `oklch(0.83 0.07 82)` | Third gradient stop of the body background. |
| `bg-4` | `oklch(0.165 0.066 285)` | `oklch(0.960 0.012 280)` | `oklch(0.435 0.035 280)` | `oklch(0.91 0.06 85)` | Final gradient stop of the body background (bottom-right). |
| `bg-overlay-1` | `oklch(0.700 0.180 263 / 0.12)` | `oklch(0.650 0.180 263 / 0.10)` | `oklch(0.700 0.180 263 / 0.10)` | `oklch(0 0 0 / 0)` | Atmospheric radial tint layered over the gradient at the top-left (royal). Transparent in neomorphic. |
| `bg-overlay-2` | `oklch(0.550 0.160 305 / 0.10)` | `oklch(0.680 0.140 305 / 0.07)` | `oklch(0.570 0.150 305 / 0.08)` | `oklch(0 0 0 / 0)` | Atmospheric radial tint at the bottom-right (purple). Transparent in neomorphic. |
| `accent-royal` | `oklch(0.605 0.222 263)` | `oklch(0.500 0.215 263)` | `oklch(0.625 0.220 263)` | `oklch(0.500 0.190 263)` | Primary brand accent (royal blue). Primary GlassButton fill, text selection, .tech-tag--accent tint, fallback panel tint. |
| `accent-royal-bright` | `oklch(0.690 0.175 263)` | `oklch(0.580 0.225 263)` | `oklch(0.710 0.180 263)` | `oklch(0.580 0.190 263)` | Link color and the lit highlight of primary buttons and active nav items. As link text: dark 5.6, light 4.0, hybrid 2.2, neomorphic 2.6. Below 4.5:1 outside dark; source value kept, flagged. |
| `accent-royal-deep` | `oklch(0.485 0.231 263)` | `oklch(0.420 0.230 263)` | `oklch(0.505 0.230 263)` | `oklch(0.420 0.205 263)` | Pressed and shaded edge of royal fills (primary button gradient bottom). |
| `accent-emerald` | `oklch(0.730 0.130 152)` | `oklch(0.620 0.135 153)` | `oklch(0.730 0.130 152)` | `oklch(0.550 0.130 153)` | Alternate accent. The .oz CTA color and emerald GlassButton; 'Open source' availability badge. |
| `accent-emerald-bright` | `oklch(0.855 0.135 153)` | `oklch(0.700 0.140 153)` | `oklch(0.840 0.135 153)` | `oklch(0.650 0.140 153)` | Lit highlight of emerald and oz buttons. |
| `accent-emerald-deep` | `oklch(0.570 0.118 153)` | `oklch(0.490 0.125 154)` | `oklch(0.570 0.118 153)` | `oklch(0.420 0.120 154)` | Shaded edge of emerald and oz fills. |
| `glass-bg` | `oklch(1 0 0 / 0.04)` | `oklch(1 0 0 / 0.55)` | `oklch(1 0 0 / 0.08)` | `oklch(0.91 0.06 85)` | Resting fill of every glass surface: GlassPanel, form controls, nav bar, tech-tag. Solid sand in neomorphic. |
| `glass-bg-hover` | `oklch(1 0 0 / 0.08)` | `oklch(1 0 0 / 0.75)` | `oklch(1 0 0 / 0.14)` | `oklch(0.94 0.08 90)` | Glass fill on hover and for raised triggers (Prism trigger, secondary button hover). |
| `glass-border` | `oklch(1 0 0 / 0.10)` | `oklch(0.20 0.020 270 / 0.12)` | `oklch(1 0 0 / 0.18)` | `oklch(0.55 0.06 75 / 0.22)` | 1px hairline on glass surfaces, dividers inside panels. |
| `glass-border-strong` | `oklch(1 0 0 / 0.20)` | `oklch(0.20 0.020 270 / 0.22)` | `oklch(1 0 0 / 0.30)` | `oklch(0.40 0.05 72 / 0.30)` | Stronger 1px edge for popovers, focused or framed surfaces. |
| `highlight-top` | `oklch(1 0 0 / 0.95)` | `oklch(1 0 0 / 0.95)` | `oklch(1 0 0 / 0.90)` | `oklch(0.94 0.08 90 / 0.85)` | Inset bevel light along the top edge of glass surfaces (the 'wet' rim). |
| `highlight-top-soft` | `oklch(1 0 0 / 0.25)` | `oklch(1 0 0 / 0.55)` | `oklch(1 0 0 / 0.35)` | `oklch(0.94 0.08 90 / 0.50)` | Soft inner glow under the top bevel. |
| `highlight-bottom` | `oklch(1 0 0 / 0.55)` | `oklch(0.95 0 0 / 0.30)` | `oklch(1 0 0 / 0.50)` | `oklch(0.40 0.05 72 / 0.15)` | Inset reflected light along the bottom edge; warm dark-brown shadow in neomorphic. |
| `highlight-bottom-soft` | `oklch(1 0 0 / 0.12)` | `oklch(0.95 0 0 / 0.10)` | `oklch(1 0 0 / 0.14)` | `oklch(0.40 0.05 72 / 0.08)` | Soft inner glow above the bottom bevel. |
| `shadow-side` | `oklch(0 0 0 / 0.10)` | `oklch(0.20 0.020 270 / 0.08)` | `oklch(0 0 0 / 0.12)` | `oklch(0.40 0.05 72 / 0.22)` | Inset side shading and the soft outer drop shadow of glass surfaces. |
| `color-fg-primary` | `oklch(1 0 0 / 0.96)` | `oklch(0.220 0.022 270)` | `oklch(0.975 0.005 250)` | `oklch(0.32 0.03 75)` | Headings and primary text on bg-1..bg-4 and on glass-bg; label color on royal and emerald buttons in dark and hybrid. Contrast: dark 15.0, light 15.2, hybrid 5.6, neomorphic 7.5. |
| `color-fg-secondary` | `oklch(1 0 0 / 0.86)` | `oklch(0.355 0.022 270)` | `oklch(0.890 0.010 250)` | `oklch(0.45 0.06 75)` | Body copy and taglines on bg-1..bg-4 and glass-bg. Contrast (min over bg-1..4 and glass): dark 12.2, light 9.8, hybrid 4.3 and neomorphic 4.4 (both just under 4.5:1; kept as the source has them). |
| `color-fg-tertiary` | `oklch(0.910 0.020 247 / 0.78)` | `oklch(0.475 0.020 250)` | `oklch(0.790 0.020 247)` | `oklch(0.52 0.06 75)` | Descriptions, helper text and card copy on bg-1..bg-4 and glass-bg. Contrast: dark 8.0, light 5.9, hybrid 3.1, neomorphic 3.3. In hybrid and neomorphic use only at 24px+ or for non-essential text (source values kept). |
| `color-fg-muted` | `oklch(0.880 0.020 247 / 0.62)` | `oklch(0.610 0.018 250)` | `oklch(0.685 0.025 247)` | `oklch(0.58 0.06 75 / 0.90)` | Meta lines, captions, placeholders, section labels on bg-1..bg-4 and glass-bg. Lowest-emphasis text; not for body copy. Contrast: dark 5.2, light 3.3, hybrid 2.1, neomorphic 2.3. Fails 4.5:1 outside dark; source value kept, flagged. |
| `brand-color` | `oklch(0.945 0.020 245 / 0.92)` | `oklch(0.320 0.180 263 / 0.95)` | `oklch(0.950 0.020 245 / 0.95)` | `oklch(0.300 0.180 263 / 0.95)` | The wordmark (BrandName) and brand chevron ink. Never reused for UI text. |
| `brand-glow` | `oklch(0.870 0.060 250 / 0.55)` | `oklch(0.520 0.210 263 / 0.30)` | `oklch(0.760 0.130 252 / 0.45)` | `oklch(0.550 0.180 263 / 0.20)` | Royal halo around the wordmark, brand orb and panels (outer 0 0 Npx glow). |
| `neo-surface` | `oklch(1 0 0 / 0.04)` | `oklch(1 0 0 / 0.55)` | `oklch(1 0 0 / 0.08)` | `oklch(0.83 0.07 82)` | Neomorphic dual-shadow elevation surface. Aliases glass-bg in the glass themes. |
| `neo-shadow-light` | `oklch(0 0 0 / 0)` | `oklch(0 0 0 / 0)` | `oklch(0 0 0 / 0)` | `oklch(0.94 0.08 90 / 0.90)` | Neomorphic light-side (top-left) shadow. Fully transparent in glass themes. |
| `neo-shadow-dark` | `oklch(0 0 0 / 0)` | `oklch(0 0 0 / 0)` | `oklch(0 0 0 / 0)` | `oklch(0.40 0.05 72 / 0.25)` | Neomorphic dark-side (bottom-right) shadow. Fully transparent in glass themes. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Cormorant Garamond", Georgia, "Times New Roman", serif |
| `body` | "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif |
| `ui` | "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif |
| `mono` | "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `brand-name-xl` | 104px / 1 | 600 |  | Hero wordmark. Source is clamp(64px, 8vw + 1rem, 104px); 104px is the cap. Ink brand-color. |
| `brand-name-lg` | 76px / 1 | 600 |  | BrandName default size (lg). |
| `brand-name-md` | 56px / 1 | 600 |  | BrandName md. |
| `brand-name-sm` | 32px / 1 | 600 |  | BrandName sm. |
| `brand-name-xs` | 25px / 1 | 600 |  | Footer and mobile-nav header wordmark. |
| `heading-2` | 2.5rem / 1.05 | 600 |  | h2. Source is clamp(2rem, 3vw + 1rem, 2.5rem). |
| `page-title` | 2rem / 1.1 | 500 |  | PageHeader title under the wordmark. |
| `heading-3` | 1.5rem / 1.05 | 600 |  | h3: section headings inside panels. |
| `heading-4` | 1.25rem / 1.05 | 600 |  | h4: sub-headings, tech decision titles. |
| `hero-tagline` | 22px / 1.6 | 400 |  | Hero tagline, color-fg-secondary, max 56ch. Line height inherits the html 1.6. |
| `body-lead` | 17px / 1.75 | 400 |  | Hero description and lead paragraphs, color-fg-tertiary, max 56ch. |
| `body` | 1rem / 1.6 | 400 |  | Default html text: 16px, leading-normal. |
| `meta` | 0.875rem / 1.6 | 400 |  | text-sm meta lines and captions in color-fg-muted. |
| `button-lg` | 17px / 1.6 | 500 |  | GlassButton lg label. |
| `button-md` | 15px / 1.6 | 500 |  | GlassButton md label. |
| `button-sm` | 13px / 1.6 | 500 |  | GlassButton sm label and filter chips. |
| `code` | 0.92em / 1.6 | 400 |  | code, pre, kbd, samp at 0.92em of the surrounding text. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-2xs` | `0.25rem` | Hairline gaps: icon to label, tag internals. |
| `space-xs` | `0.5rem` | Tight gaps between chips and inline controls. |
| `space-sm` | `0.75rem` | Gap between related controls; small panel inner rhythm. |
| `space-md` | `1rem` | Default Stack gap; small panel padding. |
| `space-lg` | `1.5rem` | Default Grid gap; main side padding. |
| `space-xl` | `2rem` | Space under the nav; section rhythm inside panels. |
| `space-2xl` | `3rem` | Top padding of main; gap between page sections. |
| `space-3xl` | `4rem` | Large section separation. |
| `space-4xl` | `6rem` | Bottom padding of main; hero breathing room. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-sm` | `8px` | Small chips and inner elements. |
| `radius-md` | `16px` | Form controls and tech tags. |
| `radius-lg` | `24px` | Popovers (Prism panel) and medium panels. |
| `radius-xl` | `36px` | GlassPanel md/lg corners. |
| `radius-2xl` | `48px` | Large GlassPanel corners. |
| `radius-3xl` | `56px` | XL panels (Hero, CaseStudy). |
| `radius-full` | `9999px` | Pills, discs and the brand orb. |

## Components

| Component | Group | What it is |
|---|---|---|
| **BrandMark** | Brand | The secondary brand identity: a polished glass orb holding an embossed rounded chevron. |
| **BrandName** | Brand | The wordmark: "P. |
| **CaseStudy** | Display | The full case-study layout: an XL GlassPanel with a header (title, availability, tagline), a rail (tech stack, downloads, CTA) and a body of sections. |
| **CaseStudyCard** | Display | The overview card for one case study: title, availability badge, tagline, brief description, up to six tech tags, and a "Read case study" link row. |
| **Container** | Layout | A centered max-width wrapper. |
| **FactsPanel** | Surfaces | A stat and metric callout: a GlassPanel (md, unpadded) holding a definition list of label and value rows. |
| **Footer** | Brand | The site footer: brand block (orb, xs wordmark, location, tagline), Connect and Contact link columns, and a meta row. |
| **GlassButton** | Actions | The site's only button: skeuomorphic glass that lifts on hover and depresses on press, with a gloss overlay. |
| **GlassField** | Forms | The form field wrapper: label, required marker, the control slot, and a helper or error line. |
| **GlassInput** | Forms | A single-line text input on the frosted glass surface (matte, no blur, in neomorphic). |
| **GlassPanel** | Surfaces | The universal surface: thick frosted glass with bevel highlights, inset shadows, a drop shadow and a royal atmospheric glow. |
| **GlassSelect** | Forms | A native restyled as a glass control with its own caret glyph. |
| **GlassTextarea** | Forms | A multi-line text field on the glass surface. |
| **Grid** | Layout | A CSS grid with fixed columns or auto-fit cells and a token gap. |
| **Hero** | Brand | The landing hero: an XL unpadded GlassPanel with the orb and wordmark lockup, tagline, description, two CTAs and external profile links. |
| **MobileNav** | Navigation | The mobile navigation: a floating glass disc at bottom-right that opens a full-screen dim with a glass panel growing out of the disc. |
| **Nav** | Navigation | The desktop navigation: a centered, sticky glass pill bar with Home, About, Work (dropdown of case studies), CV, Contact and Styleguide (dropdown). |
| **PageHeader** | Brand | The top-of-page lockup: a hero-size BrandMark beside the wordmark (linking home), a page title and a meta line. |
| **PrismPanel** | Navigation | The floating palette and theme controller (bottom-left): mode (Light, Dark, Hybrid, System, Neo), mixing model, base hue slider, AA or AAA contrast, mono swatc… |
| **Stack** | Layout | A flex layout with a token-driven gap. |
| **TechTag** | Display | The universal display chip: a non-interactive pill for skills, tech stack, tags and matched-skill markers. |
| **TokenUsage** |  | A styleguide helper: a collapsible "Used in N places" list of every CSS reference to one token, read from src/data/tokenUsage.json (built by npm run scan:token… |

Props for each component are in `Prism Design/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#branded-prism-design-example).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Voice and content

- Write in the first person, direct and confident, as a senior consultant talking to decision makers: "SMB, mid-market, and enterprise organizations call me when they need workplace modernization done right the first time."
- Lead with outcomes and scope, then evidence. Case studies run in a fixed order: the problem, what it does, the approach, architecture, tech decisions and rationale, my role, status.
- Headings are sentence case ("The problem", "Selected work"). Small labels (field labels, fact labels, footer column heads, Prism section labels) are UPPERCASE in `text-xs`, widely tracked (`tracking-widest` in case studies).
- Name real technologies exactly as their makers do ("PostgreSQL + RLS", "React Native (Expo)").
- Separate short inline items with a middle dot ("LinkedIn · GitHub · CV").
- No emoji. The only glyph in UI copy is the ✓ inside an accent tech tag.

### Themes

Four themes, set with `data-theme` on `<html>`: `dark` (default, deep navy frosted glass), `light` (airy off-white glass), `hybrid` (dusk mid-tones with light text) and `neomorphic` (solid warm sand, soft dual shadows, no blur). A fifth site mode, System, resolves to light or dark by `prefers-color-scheme`. With no attribute the page renders dark.

- Every component must read correctly in all four. Switch themes before calling work done.
- Glass themes carry a glossy `::after` sheen; neomorphic replaces it with a dry sandpaper grain and removes backdrop blur. That finish attaches only to primitive class names (`glass-panel`, `glass-btn`, `case-study-card`, `nav-bar`, `tech-tag`, `glass-field-shell` and the popovers), so bespoke classes get no finish at all.
- The Prism panel can re-key the palette at runtime (base hue, mixing model, presets). It overrides the `bg-*` and accent tokens inline and emits `--panel-c1` to `--panel-c4`, `--oz-color` and `--bg-gradient`. Always read colors through tokens so generated palettes flow through.

### Color

- Page ground is the 135deg gradient `bg-1` → `bg-2` → `bg-3` → `bg-4`, with the radial tints `bg-overlay-1` (top-left) and `bg-overlay-2` (bottom-right) over it.
- Surfaces: `glass-bg` at rest, `glass-bg-hover` on hover and for raised triggers; edges `glass-border`, stronger `glass-border-strong` for popovers and focus.
- Bevel lighting is built from `highlight-top`, `highlight-top-soft`, `highlight-bottom`, `highlight-bottom-soft` and `shadow-side`. Compose new surfaces from these; never invent rgba shadows.
- Text: `color-fg-primary` for headings and key text, `color-fg-secondary` for body, `color-fg-tertiary` for descriptions and helper text, `color-fg-muted` for meta and captions only.
- Accent: `accent-royal` is the brand action color (primary button, selection, active states); `accent-royal-bright` is the link color and lit highlight; `accent-royal-deep` the pressed edge.
- Alternate accent: `accent-emerald` via the `.oz` family (`.oz`, `.oz-bg`, `.oz-border`, `.oz-glow`) for CTAs that must break out of the palette. On a green-keyed palette the runtime swaps it to ruby, so never hard-code emerald for an oz CTA.
- The wordmark alone uses `brand-color` and `brand-glow`.
- Floating menus sit on the popover surface: `bg-2` at 95%, so the content behind is occluded.

**Known contrast gaps (source values kept, not re-tinted):** outside dark, `color-fg-muted` and `accent-royal-bright` link text fall below 4.5:1 (light 3.3 and 4.0; hybrid 2.1 and 2.2; neomorphic 2.3 and 2.6), and `color-fg-secondary` / `color-fg-tertiary` dip under it in hybrid and neomorphic. White labels on `accent-royal` measure 4.1:1 in dark and 3.8:1 in hybrid. Keep essential copy on `color-fg-primary` or `color-fg-secondary` in those themes and reserve muted text for non-essential meta.

### Type

- Display: `display` (Cormorant Garamond) for the wordmark and all headings, weight 500 to 600, `leading-tight`, `tracking-tight`.
- Body: `body` (Inter) at `body` style, 16px on `leading-normal` (1.6). Lead paragraphs use `body-lead` (17px on `leading-relaxed`), max 56ch.
- UI: `ui` (Geist) for button labels and controls, weight 500.
- Code: `mono` (JetBrains Mono) at 0.92em.
- All four load from Google Fonts: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300..900&family=Geist:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap`.
- Size text from the `text-xs` … `text-6xl` scale; h2 is fluid between `text-2xl` and `text-3xl`.
- Prose keeps a ch-based measure (about 56 to 75ch) even when the layout widens.

### Space, shape, layout, motion

- Every padding, gap and margin is a `space-*` token (`space-2xs` 4px to `space-4xl` 96px). New numbers mean a new token, never an inline literal.
- Corners: `radius-md` for controls and tags, `radius-lg` for popovers, `radius-xl` / `radius-2xl` for panels, `radius-3xl` for XL panels, `radius-full` for pills and the orb. Buttons carry fixed radii by size (18, 24, 28px).
- Layout width comes from `content-width-*`; `main` caps at `content-width-xl` (1440px) with `space-2xl` top and `space-4xl` bottom padding.
- Motion is physical: `easing-out` for lifts, fades and panels; `duration-fast` for link color, `duration-base` for theme and panel changes, `duration-slow` for button lift and press. Buttons rise on hover and sink on press. Honor `prefers-reduced-motion`, as the buttons, form controls, nav, mobile nav and Prism panel do.
- Backdrop strength is `glass-blur` / `glass-saturate` and changes per theme (zero blur in neomorphic).

### Components

Compose, don't invent. Before writing any new card, panel, pill or button markup, find the primitive:

- Every panel-shaped container is a `GlassPanel`. Nested panels must tint differently from their parent (`panel-a`, `panel-b`: first nest `--panel-c1` at 18 to 22%, second `--panel-c2` at 30 to 36%).
- Every clickable, toggleable or focusable rectangle is a `GlassButton` (`primary`, `secondary`, `emerald`, `oz`). Toggle chips are `GlassButton size="sm"`, primary when active.
- Every display-only pill is `.tech-tag` (`.tech-tag--accent` for matched or active).
- Every form control is `GlassInput`, `GlassSelect` or `GlassTextarea` inside a `GlassField`.
- Layout is `Container`, `Stack` and `Grid`; no hand-rolled flex or grid wrappers.
- Brand lockups are `BrandMark` + `BrandName`; page tops use `PageHeader`; landing tops use `Hero`.
- Site chrome (`Nav`, `MobileNav`, `Footer`, `PrismPanel`) appears once per page, from the layout.
- A new component, if truly needed, composes existing primitives; its scoped CSS handles layout only (margin, padding, gap, placement), never surface treatment.

Do not: write a `div` with its own background, radius and shadow; invent `.my-chip`, `.my-btn`, `.cv-foo-card`; add `<style is:global>` overrides on a page; hard-code colors or sizes.

### Brand marks and iconography

- The identity is the orb (`BrandMark`) plus the live wordmark "P. R. Manjee" (`BrandName`). Their bevel and emboss come from four SVG filters (`prism-polished`, `prism-polished-small`, `prism-polished-small-bright`, `prism-embossed-pronounced`) that the page must define once; the component previews inline them.
- Outside the live components use the files in Logos: `favicon.svg` for the orb and `social-card.png` for link previews. Never redraw or recolor the mark.
- Icons are a handful of inline line glyphs with round caps, stroked in `currentColor` (see Icons). There is no icon font. Draw new glyphs the same way: 1.4 to 1.6 stroke on a small viewBox, round caps and joins, no fills.

### Not synced

- Colors defined with `var()` or `color-mix()` are carried as aliases or moved to the stylesheet: `neo-surface` aliases `glass-bg` in the glass themes; `surface-popover` (`color-mix` of `bg-2`) and the per-theme `glass-blur`, `glass-saturate` and `brand-filter-xs` values live at the top of `components/bundle.css`. `transparent` is written `oklch(0 0 0 / 0)`.
- The site's runtime palette generator (`prism-palette.ts`, `prism-runtime.ts`) and its 20 swatches are not tokens here; the Prism panel preview shows them.
- No font files: all four families are Google-hosted.
- Components are static renditions (Astro components cannot run as a JS bundle): each preview is the component's rendered markup styled by `bundle.css`, which is the site's `global.css` plus every component's own `<style>` block verbatim. Not carried: the `cv/` widgets (AudienceSwitcher, JdPasteInput, RoleCard, SectionFilterDrawer, SkillFilterChips, TimeAxisSlider), the unused `GlassDesign1/2` Figma Make React kits, and the earlier `sessions/` and `src2v1/` drafts.
- The source references `--glass-border-subtle` without defining it.
