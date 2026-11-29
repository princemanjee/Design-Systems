# Dialog

A modal decision drawn as a panel over a scrim.

- Provide: a `<dialog>` (or `role="dialog" aria-modal="true"`) with `t-dialog`, a title bar that names the decision, a body and `t-dialog__actions`.
- Focus moves into the dialog on open and returns to the trigger on close; Escape closes it.
- The action buttons use Button and its states.

States shown: rest, hover, pressed, focus, disabled, selected.
