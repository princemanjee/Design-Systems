Single-line text input with optional label, hint and error.

```jsx
<Input label="Email" type="email" placeholder="name@example.com" hint="We only use this for receipts." />
<Input label="Postcode" error="Enter a valid postcode" defaultValue="12" />
```

Passes all native input props. `error` turns the edge and ring to danger.
