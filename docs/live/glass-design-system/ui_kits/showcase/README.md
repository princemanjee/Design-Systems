# Showcase UI kit

The showcase page the Glass brief asks for, built as a small click-through site so the style can be judged as a product.

- `index.html` — shell: floating NavBar, view switching, toasts, PrismPanel. Loads `prism-boot.js` in `<head>` so the saved theme applies before first paint.
- `Home.jsx` — hero panel, three cards, contact form, table.
- `Dashboard.jsx` — stat cards, tabbed queue table, row dialog (approve / reject), activity list, settings.
- `Kyc.jsx` — four-step identity verification form with validation, review and confirm dialog.
- `Library.jsx` — tokens and every component in its states.

All sample data (applicants, invoices) is fictional. Screens compose the bundled components only; page layout uses the small helper classes in `index.html`.
