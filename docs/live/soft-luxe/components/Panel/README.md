# Panel

The largest pane: `radius-panel` corners, a 1.5px rim, and `shadow-panel`. Its title bar is a slightly deeper strip (`titlebar-fill` to `titlebar-fill-low`) with a light line along the top and a hairline beneath.

## Markup

`<section class="sl-panel"><header class="sl-titlebar"><h2 class="sl-title">New commission</h2></header><div class="sl-panel-body">…</div></section>`.

## You provide

The title (in the `title` style, never smaller than the body copy), an optional badge or close button at the right of the bar, and the body.

## States

A panel is a container: it does not hover or press. Focus, disabled and selected belong to the controls inside it.

## Do not

- Stack panels with no ground showing between them: leave `space-6` or more.
