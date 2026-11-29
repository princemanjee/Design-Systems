The full case-study layout: an XL `GlassPanel` with a header (title, availability, tagline), a rail (tech stack, downloads, CTA) and a body of sections.

Every case-study page is driven from `src/data/caseStudies.ts`. Do not reuse the pattern for non-case-study content.

| Prop | Notes |
|---|---|
| `title`, `tagline`, `problem`, `approach`, `status`, `techStack` | required; the three prose fields split into paragraphs on blank lines |
| `availability` | `open-source` (CTA "View on GitHub" to `repoUrl`) or `commercial-preserved` (CTA "Inquire about licensing" to a prefilled mailto) |
| `repoUrl`, `accentColor` | optional; `accentColor` tints the title |
| `features`, `techDecisions` (`{choice, rationale}`), `role` (`{description, timeframe}`) | optional sections |
| `architectureDiagramUrl` + `architectureDiagramAlt`, `screenshots` (`{src, alt, caption?}`), `downloads` (`{url, filename, label, description?, fileSize?}`) | optional; images open in a shared lightbox |
| `layout` | `standard` `wide` `multicol` `twopane` (default `twopane`) |

The CTA is a `GlassButton variant="oz"`. Nested sections tint with `--panel-c1` at about 20% so they read as a layer above the outer panel. The preview is a static rendition with abridged copy.
