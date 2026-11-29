Tabs for switching between sibling views inside a panel or page.

```jsx
<Tabs items={[{id:'overview',label:'Overview',content:<p>...</p>},{id:'activity',label:'Activity',content:<p>...</p>}]} />
```

Each item may carry `content`; omit it to drive your own panels from `onChange`.
