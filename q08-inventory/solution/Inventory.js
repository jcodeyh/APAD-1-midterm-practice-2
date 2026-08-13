import React, { useState } from 'react';

function Inventory(props) {
  const [items, setItems] = useState(props.initialItems);
  // Lazy initializer, the Sets.js pattern.
  const [flagged, setFlagged] = useState(() => new Set());

  const handleChangeQty = (name, delta) => {
    const next = Math.max(0, items[name] + delta);
    // New object, computed key for the one property that changed.
    setItems({ ...items, [name]: next });
  };

  const handleToggleFlag = (name) => {
    // A NEW Set — reusing the old one would not trigger a re-render.
    const next = new Set(flagged);
    if (next.has(name)) {
      next.delete(name);
    } else {
      next.add(name);
    }
    setFlagged(next);
  };

  const totalUnits = Object.values(items).reduce((sum, qty) => sum + qty, 0);

  return (
    <div>
      {Object.entries(items).map(([name, qty]) => (
        <div key={name}>
          <span>
            {name}: {qty}
            {flagged.has(name) ? ' (LOW)' : ''}
          </span>
          &nbsp;
          <button onClick={() => handleChangeQty(name, 1)}>+</button>
          <button onClick={() => handleChangeQty(name, -1)}>-</button>
          <button onClick={() => handleToggleFlag(name)}>Flag</button>
        </div>
      ))}

      <p>Flagged items: {flagged.size}</p>
      <p>Total units: {totalUnits}</p>
    </div>
  );
}

export default Inventory;
