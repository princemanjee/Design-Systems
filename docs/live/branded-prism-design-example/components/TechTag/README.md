The universal display chip: a non-interactive pill for skills, tech stack, tags and matched-skill markers. A global class in `global.css`, not a component file.

Use `class="tech-tag"` on a `span` or `li`, text wrapped in an inner `span`. Add `tech-tag--accent` for the royal-tinted "matched" or "active" state; a leading ✓ glyph is the convention.

It carries bevel and gloss in glass themes and grit in neomorphic. Never invent `.my-chip` or `.foo-pill`. For interactive chips use `GlassButton size="sm"` instead.

```html
<span class="tech-tag"><span>Microsoft 365</span></span>
<li class="tech-tag tech-tag--accent"><span aria-hidden="true">✓</span><span>Cloud Migration</span></li>
```
