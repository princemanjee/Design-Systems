# Button

Buttons start an action; four variants, each in six states.

- Provide: a `<button type="button">` with `t-btn` and one variant class: `t-btn--primary`, `t-btn--secondary`, `t-btn--ghost` or `t-btn--danger`. Add `t-btn--sm` for dense rows.
- Label: verb first, sentence case, no arrows or icons as filler ("Deploy", not "DEPLOY").
- One primary per view. Danger only for destructive or irreversible actions.
- Selected (a toggle that stays on) is `aria-pressed="true"`. Disabled is the `disabled` attribute.
- Rest is an outline. Focus and selected invert: phosphor fill, black text. Hierarchy comes from brightness: primary uses `border-strong` and `primary-strong`, secondary and ghost use `text-secondary`.

States shown: rest, hover, pressed, focus, disabled, selected.
