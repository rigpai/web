Removable label chip for editable collections. Pill-shaped; renders an × remove button when `onRemove` is provided.

```jsx
<Tag onRemove={() => removeLabel('draft')}>draft</Tag>
<Tag>read-only</Tag>
<Tag variant="tone-1" onRemove={() => removeLabel('field notes')}>field notes</Tag>
```

**Variants:** `default` · `tone-1` · `tone-2`. A tone is one of the brand's hues. It sets one kind of label apart from another, and means nothing by itself.

**When to use Tag vs Badge:** Tag is for lists the reader can edit (remove action available). Badge is for read-only labels.
