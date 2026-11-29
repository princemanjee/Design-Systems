# ListRow

One selectable item in a list: an optional monogram, a title, a meta line and a trailing note.

**Provide:** `title`, optional `meta`, `lead` (a letter or short node for the monogram), `trail`, `onClick`, `selected` (renders `aria-current`), `disabled`. Wrap rows in `List`.

- Each row is a hairline pane (`surface`, `border`, `radius-md`); hover raises it to `surface-raised` with a gold edge.
- The monogram is a round well with a gold rim and a display-face initial.
