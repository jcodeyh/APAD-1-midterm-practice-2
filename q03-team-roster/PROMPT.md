# Question 3 (5 points): Team Roster

Build a roster where the user can add and remove team members.

Your task is to:

1. Create a `TeamRoster` component that takes two props: `teamName` and
   `initialMembers` (an array of name strings).
2. Keep two pieces of state: the text currently typed in the input, and the list
   of members. Store each member as an object with an `id` and a `name`, seeded
   from `props.initialMembers`.
3. Render a controlled text `<input>` — its `value` comes from state and it
   updates state through `onChange`.
4. Render an `Add` button that appends the typed name to the list and clears the
   input. Ignore the click if the input is empty/whitespace, or if that name is
   already on the roster.
5. Render a `Delete` button that removes the member whose name matches the typed
   text, and clears the input.
6. Render the roster as a `<ul>` of `<li>` elements with correct `key`s. Each
   `<li>` also gets its own `Remove` button that deletes just that member.
7. Render `<teamName> members: <N>`. When the roster is empty, render
   `No members yet.` instead of the list.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `TeamRoster.js`
