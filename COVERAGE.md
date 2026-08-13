# What each question drills

Traced to the instructor's `react-class-code/src` files (and the published
practice PDF).

| Q | Question | Class-code sources | Core skills |
|---|---|---|---|
| 1 | Course Catalog | `WelcomeFunc.js`, `Lists.js`, `Keys.js`, `MyCompFunc.js` | props, `.map()`, `key`, ternary in JSX |
| 2 | Vote Counter | `StateExample.js`, `Toggle.js` | `useState` seeded from props, event handlers, `&&` conditional, per-instance state |
| 3 | Team Roster | `AddDeleteExample.js`, `Forms.js` | controlled input, spread-add, `filter`-delete, empty state |
| 4 | Hardware Checkout | `FuncAsProp.js`, `Table.js`, `ObjectExample.js`, practice PDF | parent-owned state, callback props, immutable `.map()` update, clamping |
| 5 | Student Table | `Table.js`, `TableApp.js`, `DropdownMenu.js`, `DropDown.js` | `<table>` composition, controlled `<select>`, dynamic options, derived filtering |
| 6 | Signup Form | `Forms.js`, `MailForms.js`, `ObjectExample.js`, `RadioButton.js`, `DropdownMenu.js` | one object in state, spread + computed key, radio group, checkbox, `preventDefault` |
| 7 | Rating Picker | `FuncAsProp.js`, `Toggle.js` | functions as props, lifting state up, stateless child |
| 8 | Inventory | `ObjectExample.js`, `Maps.js`, `Sets.js` | `Object.entries`, computed keys, `Set` state without mutation |
| 9 | Thermostat | `MyCompClass.js`, `MailForms.js` | class component, `constructor`/`super`, `this.setState`, `.bind(this)` |
| 10 | Fetch List | ComponentLifeCycle material | `useEffect([])`, `fetch().then()`, loading/error states |

## The published practice question itself

Question 1 of `Midterm2 Practice Questions.pdf` (ProjectManager / Project) is
already worked in
`../midterm-2-exam-kit/snippets/18-integrated-project-manager/ProjectManager.jsx`.
Do that one first — Q4 and Q7 here are the same shape with more moving parts.

## Deliberately not covered

`react-table`, bootstrap classes and `react-transition-group` appear in the class
code but need extra packages, which makes them unlikely under exam conditions.
They live in the exam kit (`snippets/13`, `14`, `15`) if you want them.
Routing, `useRef`, `useContext` and `useReducer` were never taught — skip them.
