Data table on a glass card with hairline rows.

```jsx
<Table columns={[{key:'name',label:'Name'},{key:'amount',label:'Amount',align:'right'}]} rows={[{id:1,name:'Invoice 1042',amount:'$240.00'}]} />
```

Right-align numeric columns (`align:"right"` gives tabular figures). `onRowClick` adds hover, press and keyboard focus; `selectedKey` tints a row.
