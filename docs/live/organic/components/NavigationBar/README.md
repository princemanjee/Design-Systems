# NavigationBar

A pill bar on the panel material. The brand is set in plain serif type (this system ships no logo); the current page sits on `primary-soft`.

## Markup

`<nav class="og-nav" aria-label="Main"><span class="og-nav-brand">Fernhollow</span><div class="og-nav-links"><a class="og-nav-link" aria-current="page">Orders</a>…</div><button class="og-btn og-btn--primary">New order</button></nav>`.

## You provide

The product name, three to six links, which one is `aria-current="page"`, and at most one action at the right.

## Do not

- Put more than one primary button in the bar.
