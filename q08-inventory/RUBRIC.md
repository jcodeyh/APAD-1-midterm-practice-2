# Q8 self-grading checklist (5 points)

- [ ] (1) Object state rendered with `Object.entries(items).map(([key, value]) => ...)`
      and a `key` prop on each row.
- [ ] (1) Quantity updates use spread + computed key
      (`{ ...items, [name]: value }`), clamped at 0.
- [ ] (1) `Set` state initialized lazily (`useState(() => new Set())` or
      `useState(new Set())`) and never mutated in place.
- [ ] (1) Toggling a flag builds a new Set:
      `const next = new Set(flagged); next.has(n) ? next.delete(n) : next.add(n); setFlagged(next);`
- [ ] (1) `(LOW)` marker on flagged rows; `Flagged items:` uses `.size` and
      `Total units:` sums the object's values.

Trap: `flagged.add(x); setFlagged(flagged);` does nothing visible — React sees the
same Set reference and skips the re-render.
