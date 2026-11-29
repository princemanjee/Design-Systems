# Dialog

A modal pane for one decision: the panel material at the deepest layer, over a dark scrim.

**Provide:** `open`, `title`, `children`, `actions` (usually a ghost and one primary or danger button), `onClose`. `inline` renders it in place (previews only).

- `role="dialog"`, `aria-modal`, labelled by its title. Focus moves inside on open, Tab cycles within, Escape and a click on the scrim close it, and focus returns to the trigger.
- Uses `shadow-float` and `scrim`; opens by fading in while rising 8px from 97% scale, and not at all under reduced motion.
