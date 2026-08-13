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
