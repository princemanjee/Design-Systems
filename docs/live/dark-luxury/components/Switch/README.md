# Switch

An immediate on/off setting: a soft-cornered track with a gold rim and a square knob that slides right when on.

**Provide:** `label`, `checked`/`defaultChecked`, `onChange(next)`.

- Renders `role="switch"` with `aria-checked`. Use a Switch only when the change applies at once; use a Checkbox inside forms that are submitted.
- On, the track fills with `primary` and the knob turns `on-primary`; the position also carries the state, so it never relies on colour alone.
