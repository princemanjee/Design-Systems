# Tabs

Switches between views of one subject. Each tab is a soft-cornered button; the selected tab is a gold-rimmed `surface` pane with the lacquer gloss.

**Provide:** `tabs` (`[{ label, content, disabled }]`), optional `index`/`defaultIndex`, `onChange(index)`, an `aria-label`.

- Full ARIA tabs pattern: `tablist`, `tab`, `tabpanel`; Left, Right, Home and End move between tabs.
- The tab list sits on a single `border` hairline. Use SegmentedControl for filters that change data, Tabs for views.
