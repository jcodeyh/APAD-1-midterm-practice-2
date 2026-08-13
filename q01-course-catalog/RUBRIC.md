# Q1 self-grading checklist (5 points)

- [ ] (1) `CourseList` reads the array from `props.courses` — it does **not**
      re-declare the array itself.
- [ ] (1) `.map()` renders a `Course` per item, with a unique `key` (use
      `course.id`). No key warning in the browser console.
- [ ] (1) `Course` reads every field from props and renders id, title and
      instructor.
- [ ] (1) Conditional status: ternary or `&&` produces `Open (N seats)` vs `Full`.
- [ ] (1) Summary line `Open courses: X of Y` is computed from the array
      (e.g. `filter().length`), not hard-coded.

Deductions to watch for: editing `App.js`, wrong file names, missing
`export default`, missing `import React from 'react'`.
