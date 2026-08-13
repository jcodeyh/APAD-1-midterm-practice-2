# Question 2 (5 points): Vote Counter

Build a reusable vote counter. The same component is rendered twice with
different props, and each copy must keep its own independent count.

Your task is to:

1. Create a `VoteCounter` component that takes four props: `candidate`,
   `initialVotes`, `step` and `winningVotes`.
2. Store the current vote total in state, initialized from `props.initialVotes`.
3. Render `<candidate>: <votes> votes`.
4. Render a `Vote` button that increases the total by `props.step`.
5. Render an `Undo` button that decreases the total by `props.step`, but never
   below 0. The `Undo` button must only appear when the total is greater than 0.
6. Render a `Reset` button that puts the total back to `props.initialVotes`.
7. When the total is greater than or equal to `props.winningVotes`, also render
   `<candidate> is winning!`

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `VoteCounter.js`

**Expected behavior**

- Initial render: `Alice: 3 votes` (with Undo shown) and `Bob: 0 votes`
  (with no Undo button).
- Clicking Bob's `Vote` twice gives `Bob: 4 votes`.
- Clicking Alice's `Vote` twice gives `Alice: 5 votes` and `Alice is winning!`.
- Clicking a button on one counter must never change the other counter.
