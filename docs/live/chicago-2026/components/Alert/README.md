# Alert

A bordered message block for info, success, warning and error, with an icon and a bold title.

**Markup.** `div.c26-alert.c26-alert--{info|success|warning|danger}` > an inline 24px icon SVG with class `c26-alert__icon` + a div with `strong.c26-alert__title` and `p`. Use `role="alert"` for errors, `role="status"` otherwise.

**Tokens.** Ground `*-bg`, border and icon in the status color (`info`, `success`, `warning`, `danger-text`), text in `ink`. In Night Skyline all grounds are `bkgd-gray-dark` or `bkgd-gray-cool-dark`; the border, icon and title word carry the meaning.

**The consumer provides** the title word and one or two sentences that say what happened and what to do next.

**Don't**
- Rely on color: always keep the icon and title.
- Add a thick colored left border.
