# Button

Square, uppercase action buttons with a 44px minimum height: primary, secondary, danger, text and disabled.

**Markup.** `button.c26-btn` plus one of `--primary`, `--secondary`, `--danger`, `--text`. Use `<a class="c26-btn ...">` for navigation.

**Tokens.** Primary: `primary` fill, `on-primary` label (black on Flag Blue, 9.1:1), hover `primary-hover`. Secondary: `ink` border and label, hover `surface-subtle`. Danger: `danger` fill, `on-danger` label (4.85:1). Text: `link`. Focus: a 2px `focus` outline, offset 2px.

**The consumer provides** a verb-first label of one to three words.

**Do**
- One primary button per view; pair it with a secondary or text button.
- Use danger only for destructive, irreversible actions.

**Don't**
- Round the corners; the system is square.
- Use a Flag Blue outline button: its edge is 2.3:1 on white.
