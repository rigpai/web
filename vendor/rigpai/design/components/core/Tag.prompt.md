Removable label chip for editable collections. Pill-shaped; renders an × remove button when `onRemove` is provided.

```jsx
<Tag onRemove={() => removeLabel('draft')}>draft</Tag>
<Tag>read-only</Tag>
```

**When to use Tag vs Badge:** Tag is for lists the reader can edit (remove action available). Badge is for read-only labels.
