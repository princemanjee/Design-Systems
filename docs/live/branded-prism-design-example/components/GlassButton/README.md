The site's only button: skeuomorphic glass that lifts on hover and depresses on press, with a gloss overlay.

Every clickable, toggleable or focusable rectangular control is a GlassButton. No exceptions, no `.my-btn`.

| Prop | Values | Default |
|---|---|---|
| `variant` | `primary` (royal, always-on glow), `secondary` (polished glass), `emerald` (alternate accent), `oz` (universal alternate: emerald, switching to ruby when the active palette hue is green) | `secondary` |
| `size` | `sm` (13px, radius 18px), `md` (15px, radius 24px), `lg` (17px, radius 28px) | `md` |
| `href` | renders an `<a>` instead of `<button>` | |
| `type` | `button` `submit` `reset` (buttons only) | `button` |
| `...rest` | any `data-*` / `aria-*` attribute is forwarded | |

**Consumer provides:** the label (slot). Labels set in the `ui` family (Geist) weight 500.

**Toggle chips:** use `size="sm"`, `variant="primary"` for the active state and `secondary` for inactive, keyed to `aria-pressed`. Never invent `.chip--active`.

**Contrast note:** primary and emerald labels are literal white. White on `accent-royal` measures 4.1:1 in dark and 3.8:1 in hybrid (6.3:1 in light and neomorphic); white on the emerald fill is lower still. Source values kept; prefer `lg` size or `secondary` where label legibility matters.
