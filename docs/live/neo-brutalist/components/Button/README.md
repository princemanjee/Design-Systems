# Button

Buttons start an action; four variants, each in six states.

- Provide: a `<button type="button">` with `nb-btn` and one variant class: `nb-btn--primary`, `nb-btn--secondary`, `nb-btn--ghost` or `nb-btn--danger`. Add `nb-btn--sm` for dense rows.
- Label: verb first, sentence case, no arrows or icons as filler ("Join the run", not "JOIN THE RUN").
- One primary per view. Danger only for destructive or irreversible actions.
- Selected (a toggle that stays on) is `aria-pressed="true"`. Disabled is the `disabled` attribute.
- Primary is a flat `accent` fill with ink text. On hover the hard `control-shadow` appears; on press the button moves 4px into it and the shadow goes. Selected fills with ink.

States shown: rest, hover, pressed, focus, disabled, selected.
