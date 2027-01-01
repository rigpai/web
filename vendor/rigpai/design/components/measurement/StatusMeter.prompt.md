Show the outcomes of a batch of work. Count each item once. Use `asserted` for confirmed
successes, `failed` for failures and `skipped` for items that were left out.

```jsx
<StatusMeter label="Deliveries" asserted={30} failed={2} skipped={3} />
<StatusMeter label="Deliveries" asserted={0} skipped={3} />
```

The first meter reads “30 succeeded, 2 failed, 3 skipped”. The second shows a fully
amber bar and “All items were skipped.” When all counts are zero it shows “No results.”
