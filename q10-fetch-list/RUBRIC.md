# Q10 self-grading checklist (5 points)

- [ ] (1) `import React, { useState, useEffect } from 'react';` and the effect
      has an empty dependency array `[]` — without it the fetch loops forever.
- [ ] (1) `fetch(props.url).then((res) => res.json()).then((data) => ...)` with a
      `.catch(...)`.
- [ ] (1) `loading` starts `true` and is set to `false` in both the success and
      the failure path.
- [ ] (1) Three-way render: `Loading...` / `Could not load data.` / the list,
      with a `key` on each item.
- [ ] (1) Controlled filter input; filtering is case-insensitive
      (`.toLowerCase().includes(...)`) and an empty box shows everything.

Trap: an infinite request loop means you left the dependency array off
`useEffect` entirely.

Expected warning: with `[]` as the dependency array, CRA prints
`React Hook useEffect has a missing dependency: 'props.url'`. That is a lint
*warning*, not an error — the app still compiles and runs. Fetch-once-on-mount is
the pattern taught in class, so leave it as is.
