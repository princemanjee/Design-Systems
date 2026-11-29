A styleguide helper: a collapsible "Used in N places" list of every CSS reference to one token, read from `src/data/tokenUsage.json` (built by `npm run scan:tokens`).

Styleguide pages only. **Consumer provides:** `token` (e.g. `"--accent-royal"`) and optional `collapsedByDefault` (default `true`). With no references it prints "No references found."
