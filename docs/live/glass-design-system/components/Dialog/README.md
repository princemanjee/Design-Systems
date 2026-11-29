Modal dialog on a blurred scrim, for decisions that block the page.

```jsx
<Dialog open={open} title="Delete this document?" onClose={close} footer={<><Button onClick={close}>Cancel</Button><Button variant="danger">Delete</Button></>}>This cannot be undone.</Dialog>
```

Escape and scrim click close it. Primary action sits rightmost in the footer.
