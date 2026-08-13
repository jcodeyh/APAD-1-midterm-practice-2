# Q7 self-grading checklist (5 points)

- [ ] (1) The selected value lives ONLY in `RatingPicker`. `RatingButton` has no
      `useState`.
- [ ] (1) A function is passed down as a prop and invoked by the child
      (`onClick={props.onSelect}` or `onClick={() => props.onSelect()}`).
- [ ] (1) The parent passes a per-item arrow function so the child does not need
      to know its own index: `onSelect={() => setChoice(label)}`.
- [ ] (1) `selected` is computed in the parent (`selected={choice === label}`)
      and used by the child for conditional rendering.
- [ ] (1) `No rating yet.` vs `You chose: X`, and the `Clear` button appears only
      after a choice.

Trap: `onClick={props.onSelect()}` calls the function while rendering. Pass the
function, do not call it.
