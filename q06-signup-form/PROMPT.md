# Question 6 (5 points): Signup Form

Build one controlled form that uses every input type taught in class: text,
select, radio group and checkbox.

Your task is to:

1. Create a `SignupForm` component that takes props `majors` (array of strings)
   and `standings` (array of strings).
2. Keep the whole form in a **single object** in state with the fields
   `name`, `email`, `major`, `standing` and `agree`. Update it with the spread
   operator and a computed key, e.g.
   `setForm({ ...form, [field]: value })`.
3. Render controlled inputs:
   - text input for `name`
   - text input for `email`
   - `<select>` for `major`, whose options come from `props.majors`
   - a radio group for `standing`, one radio per entry in `props.standings`
     (all radios share one `name` attribute; `checked` is driven by state)
   - a checkbox for `agree` (`checked` is driven by state, and it reads
     `e.target.checked`, not `e.target.value`)
4. Render a `Submit` button inside a `<form>`, and handle `onSubmit` with
   `event.preventDefault()` so the page does not reload.
5. Submitting is only allowed when `name` and `email` are non-empty and `agree`
   is checked. Otherwise render `Please complete the form.`
6. After a successful submit, render a summary:
   `<name> (<email>) - <major>, <standing>`

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `SignupForm.js`
