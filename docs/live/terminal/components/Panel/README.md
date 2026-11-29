# Panel

The main container: an edge you can trace, with a title bar.

- Provide: `<section class="t-panel">` with `<div class="t-titlebar"><strong>Title</strong><span class="t-tb-meta">meta</span></div>` and `<div class="t-panel__body">`.
- Panels are the ground itself inside a 1px `panel-edge`. The title bar is the one inverted strip: `titlebar-fill` with `titlebar-text`.
- States describe the panel as a region: focus is focus-within, selected marks the active panel of several.

States shown: rest, hover, pressed, focus, disabled, selected.
