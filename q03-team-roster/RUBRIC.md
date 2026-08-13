# Q3 self-grading checklist (5 points)

- [ ] (1) Controlled input: `value={input}` **and** `onChange={handleChange}`
      both present (value without onChange makes the field read-only).
- [ ] (1) Add uses the spread operator on a *new* array
      (`setList([...list, obj])`) — never `list.push(...)`.
- [ ] (1) Delete uses `.filter()` to build a new array; per-row Remove deletes by
      `id`, typed Delete deletes by `name`.
- [ ] (1) `.map()` renders `<li key={item.id}>`; input is cleared after Add and
      Delete.
- [ ] (1) Guard clauses reject empty/whitespace and duplicate names; count line
      and the `No members yet.` empty state both render correctly.

Watch for: giving `<li>` a key of `index` after deletions (works, but `id` is
the pattern taught); mutating state directly.
