Show how much of a measured group is covered. Use `features` to name the areas or groups
included in the measurement. Pass an empty list to omit the scope.

```jsx
<CoverageBar label="Delivery coverage" covered={30} uncovered={10} unmeasured={10} features={['North', 'East']} />
<CoverageBar label="Delivery coverage" covered={0} uncovered={0} unmeasured={10} features={[]} />
```

The first bar reads **75%** because 30 of the 40 measured locations have service.
The remaining 10 locations appear in the neutral segment. When no locations have been
measured, the bar reads **not measured**.
