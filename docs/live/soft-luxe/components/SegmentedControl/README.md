# SegmentedControl

A pill track holding two to four choices. The selected segment is filled with a three-stop gradient of the primary (`primary-bright`, `primary`, `primary-strong`) and carries `on-primary`; the rest are plain text that brightens on hover.

## Markup

`<div class="sl-seg" data-auto role="radiogroup" aria-label="Period"><button role="radio" aria-checked="true" class="sl-seg-item">Week</button>…</div>`. With `data-auto`, `SoftLuxe.init()` handles clicks and arrow keys.

## You provide

The group's `aria-label`, the options (one or two words each), and which is checked.

## Do not

- Use it for more than four options, or for navigation between pages: that is Tabs.
