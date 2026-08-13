# Question 7 (5 points): Rating Picker (functions as props)

The point of this question is passing a **function** down as a prop so a child
can talk back to its parent.

Your task is to:

1. Create a `RatingPicker` component that takes a prop `labels` (an array of
   rating labels) and a prop `question`.
2. `RatingPicker` owns the currently selected label in state, starting as `null`.
3. For each label, render a `RatingButton` child (with a `key`) that receives:
   - `label` — the text of the button
   - `selected` — a boolean, true only for the currently chosen label
   - `onSelect` — a function prop the child calls when it is clicked
4. `RatingButton` renders a `<button>` whose `onClick` calls `props.onSelect()`.
   It must not hold any state of its own. When `selected` is true, the button
   text is rendered as `* <label> *`; otherwise just `<label>`.
5. `RatingPicker` renders `You chose: <label>` once something is selected, and
   `No rating yet.` before that.
6. Render a `Clear` button that sets the selection back to `null`. It is only
   shown once a rating has been chosen.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit two files:** `RatingPicker.js` and `RatingButton.js`
