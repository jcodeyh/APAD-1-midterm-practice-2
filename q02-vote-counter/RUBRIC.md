# Q2 self-grading checklist (5 points)

- [ ] (1) `useState` is imported and initialized from `props.initialVotes`
      (`useState(props.initialVotes)`), not from a hard-coded number.
- [ ] (1) `Vote` increments by `props.step`; handler is passed as
      `onClick={...}` (a function, not a call — `onClick={handleVote}` or
      `onClick={() => setVotes(votes + props.step)}`).
- [ ] (1) `Undo` decrements by `props.step` and clamps at 0
      (`Math.max(0, votes - props.step)`).
- [ ] (1) Conditional rendering: `Undo` hidden at 0 votes, and the winning
      message rendered with `&&` or a ternary.
- [ ] (1) `Reset` returns to `props.initialVotes`, and the two instances have
      independent state (state lives inside the component, not in a module-level
      variable).

Classic mistake: writing `onClick={handleVote()}` — that calls the handler
during render and causes an infinite loop / immediate state change.
