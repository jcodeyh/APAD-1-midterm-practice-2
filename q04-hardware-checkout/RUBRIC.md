# Q4 self-grading checklist (5 points)

- [ ] (1) State lives in the parent (`HardwareManager`); the child receives data
      through props only.
- [ ] (1) Callback props: the child calls `props.onCheckOut(name, qty)` /
      `props.onCheckIn(name, qty)` — this is "lifting state up".
- [ ] (1) The parent updates immutably with `.map()` + spread
      (`{ ...set, available: ... }`). No direct mutation of the array or of a set
      object.
- [ ] (1) Clamping: `Math.min(qty, set.available)` on checkout,
      `Math.min(qty, set.capacity - set.available)` on check-in; non-positive or
      `NaN` quantities are ignored.
- [ ] (1) Child has its own controlled quantity state; `key` on each child; total
      line computed from state.

Trap: `Number('')` is `0` and `parseInt('')` is `NaN` — guard with
`if (!qty || qty <= 0) return;`.
