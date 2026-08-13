# Q6 self-grading checklist (5 points)

- [ ] (1) Single object in state, updated with spread + computed key
      (`{ ...form, [field]: value }`) — never `form.name = ...`.
- [ ] (1) Text inputs and `<select>` are controlled: `value` from state plus an
      `onChange`. Select options are mapped from `props.majors` with keys.
- [ ] (1) Radio group: every radio shares the same `name`, and
      `checked={form.standing === option}` drives which one is filled.
- [ ] (1) Checkbox uses `checked={form.agree}` and `e.target.checked` in the
      handler.
- [ ] (1) `onSubmit` calls `event.preventDefault()`; validation message vs.
      summary is conditionally rendered.

Classic mistakes: forgetting `preventDefault` (page reloads and state is wiped);
using `value` instead of `checked` for the checkbox; giving each radio a
different `name` so several can be selected at once.
