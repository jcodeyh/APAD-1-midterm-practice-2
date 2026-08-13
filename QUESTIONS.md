# APAD Midterm 2 — React Practice Questions

All ten prompts, no solutions. Attempt these blind; the checklists live in
each `qNN/RUBRIC.md`, the worked code in each `qNN/solution/`.

Every question follows the exam format: create the app with
`npx create-react-app my-first-app`, replace `src/App.js` with the provided
driver (found in `qNN/starter/App.js`), add your files to `src/`, and submit
only the named files.

---

# Question 1 (5 points): Course Catalog

A department wants a page that lists its courses and marks which ones still have
open seats.

Your task is to:

1. Create a `CourseList` component that receives the array of courses through a
   prop named `courses`.
2. Render one `Course` child component per course, passing `id`, `title`,
   `instructor` and `seats` down via props. Give each child a proper `key`.
3. Inside `Course`, render the course as:
   - a heading containing `<id> - <title>`
   - a line `Instructor: <instructor>`
   - a status line: `Open (<seats> seats)` when `seats` is greater than 0,
     otherwise exactly `Full`
4. Inside `CourseList`, render a summary line `Open courses: <X> of <Y>` where
   `X` is the number of courses with seats remaining and `Y` is the total number
   of courses.

No `useState` is required anywhere in this question.

**Setup:** create a new React app with `npx create-react-app my-first-app`, then
replace `src/App.js` with the provided `starter/App.js`. **Do not modify App.js.**

**Submit two files:** `CourseList.js` and `Course.js`

**Expected output**

```
Course Catalog
EE460N - Computer Architecture
Instructor: Dr. Rivera
Full
EE461L - Software Engineering and Design Lab
Instructor: Dr. Samant
Open (14 seats)
EE422C - Software Design and Implementation II
Instructor: Dr. Okafor
Open (3 seats)
Open courses: 2 of 3
```


> Driver: `q01-course-catalog/starter/App.js` · Checklist: `q01-course-catalog/RUBRIC.md`

---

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


> Driver: `q02-vote-counter/starter/App.js` · Checklist: `q02-vote-counter/RUBRIC.md`

---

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


> Driver: `q03-team-roster/starter/App.js` · Checklist: `q03-team-roster/RUBRIC.md`

---

# Question 4 (5 points): Hardware Checkout

This is the pattern closest to the team project. A parent component owns the
hardware data; child components request changes through callback props.

Your task is to:

1. Create a `HardwareManager` component that takes props `projectName` and
   `initialSets` (an array of objects with `name`, `capacity` and `available`).
2. `HardwareManager` holds the array of hardware sets in state. It is the only
   component allowed to change that array.
3. Render one `HardwareSet` child per set, with a proper `key`, passing the set's
   data plus two callback props: `onCheckOut` and `onCheckIn`.
4. `HardwareSet` renders the set name, the line
   `Available: <available> / <capacity>`, a controlled number input for the
   quantity (this quantity is the child's own state), and `Check Out` and
   `Check In` buttons. The buttons call `props.onCheckOut(props.name, qty)` and
   `props.onCheckIn(props.name, qty)` — the child never changes the hardware
   numbers itself.
5. In `HardwareManager`, update the matching set with `.map()` and the spread
   operator:
   - checking out cannot take more than is currently available;
   - checking in cannot push `available` above `capacity`;
   - a quantity that is not a positive number is ignored.
6. Render `<projectName> total available: <N>` summed across all sets.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit two files:** `HardwareManager.js` and `HardwareSet.js`

**Expected behavior**

- Start: `HWSet1` shows `Available: 100 / 100`, `HWSet2` shows
  `Available: 20 / 50`, total is `120`.
- Requesting 30 from `HWSet2` leaves `Available: 0 / 50` (only 20 were there).
- Checking 999 back into `HWSet2` gives `Available: 50 / 50`, not 999.


> Driver: `q04-hardware-checkout/starter/App.js` · Checklist: `q04-hardware-checkout/RUBRIC.md`

---

# Question 5 (5 points): Student Table with a Filter

Build an HTML table out of React components, plus a dropdown that filters it.

Your task is to:

1. Create a `StudentTable` component that receives the data through a prop named
   `students` (objects with `name`, `major` and `gpa`).
2. Render a controlled `<select>` whose options are `All` plus one option per
   distinct major found in the data. The selected value is kept in state and
   starts at `All`.
3. Render a `<table>` with a `<thead>` row of `Name`, `Major`, `GPA`, `Standing`
   and a `<tbody>`.
4. Render one `StudentRow` child per student that passes the filter, with a
   proper `key`. `StudentRow` returns a `<tr>` of `<td>` cells.
5. The `Standing` cell shows `Honors` when the GPA is 3.5 or higher, otherwise
   `Good`.
6. Below the table, render `Showing <X> of <Y> students`.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit two files:** `StudentTable.js` and `StudentRow.js`

**Hint:** `StudentRow` must return the `<tr>` itself — do not wrap it in a
`<div>`, or the browser will hoist it out of the table.


> Driver: `q05-student-table/starter/App.js` · Checklist: `q05-student-table/RUBRIC.md`

---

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


> Driver: `q06-signup-form/starter/App.js` · Checklist: `q06-signup-form/RUBRIC.md`

---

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


> Driver: `q07-rating-picker/starter/App.js` · Checklist: `q07-rating-picker/RUBRIC.md`

---

# Question 8 (5 points): Inventory (objects and sets in state)

This question is about the two "container" state shapes taught in class: an
object rendered with `Object.entries()`, and a `Set`.

Your task is to:

1. Create an `Inventory` component that takes a prop `initialItems`, an **object**
   whose keys are item names and whose values are quantities.
2. Keep that object in state. Render one row per entry using
   `Object.entries(...).map(([key, value]) => ...)`, with a `key` on each row.
   Each row shows `<name>: <quantity>` plus a `+` and a `-` button.
3. `+` and `-` change only that item's quantity, using the spread operator with a
   computed key: `setItems({ ...items, [name]: newQuantity })`. Quantity never
   goes below 0.
4. Keep a second piece of state that is a `Set` of flagged item names. Each row
   also has a `Flag` button that toggles that item's membership in the Set. Build
   a **new** Set every time — never mutate the one in state.
5. A flagged row renders `<name>: <quantity> (LOW)`.
6. Below the rows, render `Flagged items: <N>` and `Total units: <N>`.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `Inventory.js`


> Driver: `q08-inventory/starter/App.js` · Checklist: `q08-inventory/RUBRIC.md`

---

# Question 9 (5 points): Thermostat — CLASS component

Same skills as before, but this question must be answered with a **class-based
component**. `useState` is not allowed here.

Your task is to:

1. Create a `Thermostat` class component that `extends Component`.
2. In the `constructor(props)`, call `super(props)` and initialize
   `this.state = { temp: props.initialTemp, input: '' }`.
3. Bind every event handler in the constructor, e.g.
   `this.handleWarmer = this.handleWarmer.bind(this);`
4. Render `Target: <temp>F`.
5. `Warmer` and `Cooler` buttons change the temperature by `props.step`, using
   `this.setState(...)`. The temperature is clamped between `props.minTemp` and
   `props.maxTemp`.
6. Render a controlled text `<input>` whose value is `this.state.input`, plus a
   `Set` button that applies the typed number as the new target (still clamped).
   Ignore values that are not numbers.
7. Conditionally render `Heating` when the target is above 72, `Cooling` when it
   is below 68, and `Comfortable` otherwise.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `Thermostat.js`


> Driver: `q09-thermostat-class/starter/App.js` · Checklist: `q09-thermostat-class/RUBRIC.md`

---

# Question 10 (5 points): Fetching a List — STRETCH

Lower probability than Q1-Q9, but `useEffect` + `fetch` was covered in the
component-lifecycle material, so rehearse it once.

Your task is to:

1. Create a `SetList` component that takes a prop `url`.
2. Keep three pieces of state: `sets` (array, starts empty), `loading` (boolean,
   starts `true`) and `error` (string, starts empty).
3. Use `useEffect` with an **empty dependency array** so the fetch runs once when
   the component mounts. Fetch `props.url`, convert with `.json()`, store the
   result and set `loading` to false. On failure, set an error message and stop
   loading.
4. While loading, render `Loading...`. On error, render `Could not load data.`
5. Otherwise render one `<li>` per set (with a `key`) showing
   `<name>: <available> available`.
6. Render a controlled text input and a `Filter` behavior: only show sets whose
   name contains the typed text (case-insensitive). An empty box shows all.

Put the data file at `public/data.json`; a copy is in `starter/data.json`.
Anything served from `public/` is reachable at `/data.json` when the dev server
is running.

**Setup:** replace `src/App.js` with the provided `starter/App.js` and copy
`starter/data.json` into `public/`. **Do not modify App.js.**

**Submit one file:** `SetList.js`


> Driver: `q10-fetch-list/starter/App.js` · Checklist: `q10-fetch-list/RUBRIC.md`

---

