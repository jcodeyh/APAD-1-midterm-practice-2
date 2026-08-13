# Question 8 (5 points): Inventory (objects and sets in state)

This question is about the two "container" state shapes taught in class: an
object rendered with `Object.entries()`, and a `Set`.

Your task is to:

1. Create an `Inventory` component that takes a prop `initialItems`, an **object**
   whose keys are item names and whose values are quantities.
2. Keep that object in state. Render one row per entry using
   `Object.entries(...).map(([key, value]) => ...)`, with a `key` on each row.
   Each row shows `<name>: <quantity>` plus a `+` and a `-` button.
3. `+` and `-` change only that item's quantity, using the spread operator with a
   computed key: `setItems({ ...items, [name]: newQuantity })`. Quantity never
   goes below 0.
4. Keep a second piece of state that is a `Set` of flagged item names. Each row
   also has a `Flag` button that toggles that item's membership in the Set. Build
   a **new** Set every time — never mutate the one in state.
5. A flagged row renders `<name>: <quantity> (LOW)`.
6. Below the rows, render `Flagged items: <N>` and `Total units: <N>`.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `Inventory.js`
