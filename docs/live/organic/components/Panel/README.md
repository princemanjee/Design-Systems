# Panel

The largest pane: uneven corners from `shape-panel`, `shape-panel-2` or `shape-panel-3` in turn, the 1px leaf rim, `shadow-panel` with `glow-panel`, and a faint fibre. Its title bar is a slightly deeper strip (`titlebar-fill`) with a wavy divider beneath and an italic title.

## Markup

`<section class="og-panel"><header class="og-titlebar"><h2 class="og-title">New order</h2></header><div class="og-panel-body">…</div></section>`.

## You provide

The title (in the `title` style, never smaller than the body copy), an optional badge or close button at the right of the bar, and the body.

## States

A panel is a container: it does not hover or press. Focus, disabled and selected belong to the controls inside it.

## Do not

- Stack panels with no ground showing between them: leave `space-6` or more.
