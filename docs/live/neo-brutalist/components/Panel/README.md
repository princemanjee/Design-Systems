# Panel

The main container: an edge you can trace, with a title bar.

- Provide: `<section class="nb-panel">` with `<div class="nb-titlebar"><strong>Title</strong><span class="nb-tb-meta">meta</span></div>` and `<div class="nb-panel__body">`.
- Panels are opaque paper (`panel-fill`) with a 3px ink edge and the 6px hard `panel-shadow`. The title bar is solid ink with ground-coloured text.
- States describe the panel as a region: focus is focus-within, selected marks the active panel of several.

States shown: rest, hover, pressed, focus, disabled, selected.
