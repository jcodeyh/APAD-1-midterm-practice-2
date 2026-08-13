# Q5 self-grading checklist (5 points)

- [ ] (1) Table built with `<table>/<thead>/<tbody>/<tr>/<td>`; `StudentRow`
      returns a `<tr>` directly (no wrapper `<div>`).
- [ ] (1) `.map()` over the students with a `key`; data comes from
      `props.students`.
- [ ] (1) Controlled `<select value={...} onChange={...}>` with state starting at
      `All`.
- [ ] (1) Options are generated from the data (distinct majors), not typed out by
      hand.
- [ ] (1) Conditional `Honors` / `Good` cell, and a correct
      `Showing X of Y students` line that changes with the filter.

Distinct values, using patterns from class:
`const majors = Array.from(new Set(students.map((s) => s.major)));`
