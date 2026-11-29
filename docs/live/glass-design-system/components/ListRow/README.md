A row in a list: title, optional subtitle, leading and trailing slots.

```jsx
<ListRow title="Passport" subtitle="Uploaded 2 May" trailing={<Badge tone="success">Verified</Badge>} onClick={open} />
```

Becomes a button when `onClick` is set. Stack rows inside a Panel (`flush`) or Card; a hairline separates siblings.
