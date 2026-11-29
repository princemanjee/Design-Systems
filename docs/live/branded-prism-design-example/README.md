Prism is the design language of princerehman.com, the personal-brand portal of P. R. Manjee. It is skeuomorphic glass: thick frosted surfaces with wet bevel highlights and a royal-blue glow over a deep navy gradient, with a matte, sand-colored neomorphic alternative. Build every page from the primitives below and every value from a token.

## Voice and content

- Write in the first person, direct and confident, as a senior consultant talking to decision makers: "SMB, mid-market, and enterprise organizations call me when they need workplace modernization done right the first time."
- Lead with outcomes and scope, then evidence. Case studies run in a fixed order: the problem, what it does, the approach, architecture, tech decisions and rationale, my role, status.
- Headings are sentence case ("The problem", "Selected work"). Small labels (field labels, fact labels, footer column heads, Prism section labels) are UPPERCASE in `text-xs`, widely tracked (`tracking-widest` in case studies).
- Name real technologies exactly as their makers do ("PostgreSQL + RLS", "React Native (Expo)").
- Separate short inline items with a middle dot ("LinkedIn · GitHub · CV").
- No emoji. The only glyph in UI copy is the ✓ inside an accent tech tag.

## Themes

Four themes, set with `data-theme` on `<html>`: `dark` (default, deep navy frosted glass), `light` (airy off-white glass), `hybrid` (dusk mid-tones with light text) and `neomorphic` (solid warm sand, soft dual shadows, no blur). A fifth site mode, System, resolves to light or dark by `prefers-color-scheme`. With no attribute the page renders dark.

- Every component must read correctly in all four. Switch themes before calling work done.
- Glass themes carry a glossy `::after` sheen; neomorphic replaces it with a dry sandpaper grain and removes backdrop blur. That finish attaches only to primitive class names (`glass-panel`, `glass-btn`, `case-study-card`, `nav-bar`, `tech-tag`, `glass-field-shell` and the popovers), so bespoke classes get no finish at all.
- The Prism panel can re-key the palette at runtime (base hue, mixing model, presets). It overrides the `bg-*` and accent tokens inline and emits `--panel-c1` to `--panel-c4`, `--oz-color` and `--bg-gradient`. Always read colors through tokens so generated palettes flow through.

## Color

- Page ground is the 135deg gradient `bg-1` → `bg-2` → `bg-3` → `bg-4`, with the radial tints `bg-overlay-1` (top-left) and `bg-overlay-2` (bottom-right) over it.
- Surfaces: `glass-bg` at rest, `glass-bg-hover` on hover and for raised triggers; edges `glass-border`, stronger `glass-border-strong` for popovers and focus.
- Bevel lighting is built from `highlight-top`, `highlight-top-soft`, `highlight-bottom`, `highlight-bottom-soft` and `shadow-side`. Compose new surfaces from these; never invent rgba shadows.
- Text: `color-fg-primary` for headings and key text, `color-fg-secondary` for body, `color-fg-tertiary` for descriptions and helper text, `color-fg-muted` for meta and captions only.
- Accent: `accent-royal` is the brand action color (primary button, selection, active states); `accent-royal-bright` is the link color and lit highlight; `accent-royal-deep` the pressed edge.
- Alternate accent: `accent-emerald` via the `.oz` family (`.oz`, `.oz-bg`, `.oz-border`, `.oz-glow`) for CTAs that must break out of the palette. On a green-keyed palette the runtime swaps it to ruby, so never hard-code emerald for an oz CTA.
- The wordmark alone uses `brand-color` and `brand-glow`.
- Floating menus sit on the popover surface: `bg-2` at 95%, so the content behind is occluded.

**Known contrast gaps (source values kept, not re-tinted):** outside dark, `color-fg-muted` and `accent-royal-bright` link text fall below 4.5:1 (light 3.3 and 4.0; hybrid 2.1 and 2.2; neomorphic 2.3 and 2.6), and `color-fg-secondary` / `color-fg-tertiary` dip under it in hybrid and neomorphic. White labels on `accent-royal` measure 4.1:1 in dark and 3.8:1 in hybrid. Keep essential copy on `color-fg-primary` or `color-fg-secondary` in those themes and reserve muted text for non-essential meta.

## Type

- Display: `display` (Cormorant Garamond) for the wordmark and all headings, weight 500 to 600, `leading-tight`, `tracking-tight`.
- Body: `body` (Inter) at `body` style, 16px on `leading-normal` (1.6). Lead paragraphs use `body-lead` (17px on `leading-relaxed`), max 56ch.
- UI: `ui` (Geist) for button labels and controls, weight 500.
- Code: `mono` (JetBrains Mono) at 0.92em.
- All four load from Google Fonts: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300..900&family=Geist:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap`.
- Size text from the `text-xs` … `text-6xl` scale; h2 is fluid between `text-2xl` and `text-3xl`.
- Prose keeps a ch-based measure (about 56 to 75ch) even when the layout widens.

## Space, shape, layout, motion

- Every padding, gap and margin is a `space-*` token (`space-2xs` 4px to `space-4xl` 96px). New numbers mean a new token, never an inline literal.
- Corners: `radius-md` for controls and tags, `radius-lg` for popovers, `radius-xl` / `radius-2xl` for panels, `radius-3xl` for XL panels, `radius-full` for pills and the orb. Buttons carry fixed radii by size (18, 24, 28px).
- Layout width comes from `content-width-*`; `main` caps at `content-width-xl` (1440px) with `space-2xl` top and `space-4xl` bottom padding.
- Motion is physical: `easing-out` for lifts, fades and panels; `duration-fast` for link color, `duration-base` for theme and panel changes, `duration-slow` for button lift and press. Buttons rise on hover and sink on press. Honor `prefers-reduced-motion`, as the buttons, form controls, nav, mobile nav and Prism panel do.
- Backdrop strength is `glass-blur` / `glass-saturate` and changes per theme (zero blur in neomorphic).

## Components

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

## Brand marks and iconography

- The identity is the orb (`BrandMark`) plus the live wordmark "P. R. Manjee" (`BrandName`). Their bevel and emboss come from four SVG filters (`prism-polished`, `prism-polished-small`, `prism-polished-small-bright`, `prism-embossed-pronounced`) that the page must define once; the component previews inline them.
- Outside the live components use the files in Logos: `favicon.svg` for the orb and `social-card.png` for link previews. Never redraw or recolor the mark.
- Icons are a handful of inline line glyphs with round caps, stroked in `currentColor` (see Icons). There is no icon font. Draw new glyphs the same way: 1.4 to 1.6 stroke on a small viewBox, round caps and joins, no fills.

## Not synced

- Colors defined with `var()` or `color-mix()` are carried as aliases or moved to the stylesheet: `neo-surface` aliases `glass-bg` in the glass themes; `surface-popover` (`color-mix` of `bg-2`) and the per-theme `glass-blur`, `glass-saturate` and `brand-filter-xs` values live at the top of `components/bundle.css`. `transparent` is written `oklch(0 0 0 / 0)`.
- The site's runtime palette generator (`prism-palette.ts`, `prism-runtime.ts`) and its 20 swatches are not tokens here; the Prism panel preview shows them.
- No font files: all four families are Google-hosted.
- Components are static renditions (Astro components cannot run as a JS bundle): each preview is the component's rendered markup styled by `bundle.css`, which is the site's `global.css` plus every component's own `<style>` block verbatim. Not carried: the `cv/` widgets (AudienceSwitcher, JdPasteInput, RoleCard, SectionFilterDrawer, SkillFilterChips, TimeAxisSlider), the unused `GlassDesign1/2` Figma Make React kits, and the earlier `sessions/` and `src2v1/` drafts.
- The source references `--glass-border-subtle` without defining it.
