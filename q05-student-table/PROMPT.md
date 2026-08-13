# Question 5 (5 points): Student Table with a Filter

Build an HTML table out of React components, plus a dropdown that filters it.

Your task is to:

1. Create a `StudentTable` component that receives the data through a prop named
   `students` (objects with `name`, `major` and `gpa`).
2. Render a controlled `<select>` whose options are `All` plus one option per
   distinct major found in the data. The selected value is kept in state and
   starts at `All`.
3. Render a `<table>` with a `<thead>` row of `Name`, `Major`, `GPA`, `Standing`
   and a `<tbody>`.
4. Render one `StudentRow` child per student that passes the filter, with a
   proper `key`. `StudentRow` returns a `<tr>` of `<td>` cells.
5. The `Standing` cell shows `Honors` when the GPA is 3.5 or higher, otherwise
   `Good`.
6. Below the table, render `Showing <X> of <Y> students`.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit two files:** `StudentTable.js` and `StudentRow.js`

**Hint:** `StudentRow` must return the `<tr>` itself — do not wrap it in a
`<div>`, or the browser will hoist it out of the table.
