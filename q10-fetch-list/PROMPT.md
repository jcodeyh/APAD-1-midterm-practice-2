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
