The universal surface: thick frosted glass with bevel highlights, inset shadows, a drop shadow and a royal atmospheric glow.

Use it for every panel-shaped container: section cards, hero, drawers, popover surfaces, page-level content blocks. Never write a bespoke `.my-card` with its own background, border, radius or shadow; the gloss overlay (glass themes) and sandpaper grit (neomorphic) attach only to the `glass-panel` class.

**Consumer provides:** the children (slot).

| Prop | Values | Default |
|---|---|---|
| `size` | `sm` `md` `lg` `xl` | `lg` |
| `framed` | boolean: silver metallic frame and four corner screws | `false` |
| `padded` | boolean: size-scaled padding (`space-md` / `space-lg` / `space-xl` / `space-2xl`) | `true` |
| `class` | extra classes, e.g. `panel-a`..`panel-d` | |

Markup: `<div class="glass-panel glass-panel--md glass-panel--padded">…</div>`. Framed wraps it in `.glass-panel-framed` with four `.glass-panel-screw--tl|tr|bl|br` divs.

**Nesting:** an inner panel must tint differently from its parent. Add `panel-a` (uses `--panel-c1`) to the first nest at 18 to 22%, `panel-b` (`--panel-c2`) to the second at 30 to 36%, applied through scoped CSS as `CaseStudy` does. The `--panel-c*` values are emitted at runtime by the Prism generator and fall back to `accent-royal`.

**Framed:** reserve for feature panels. The screws sit in the corners over the padding; keep text clear of them (size `xl` gives enough room).
