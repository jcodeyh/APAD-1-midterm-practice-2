import React, { useState } from 'react';

// Child: owns only the quantity typed into its own input.
// It never changes the hardware numbers — it asks the parent to.
function HardwareSet(props) {
  const [qty, setQty] = useState('');

  const handleQtyChange = (e) => {
    setQty(e.target.value);
  };

  return (
    <div>
      <h3>{props.name}</h3>
      <p>
        Available: {props.available} / {props.capacity}
      </p>
      <input type="number" value={qty} onChange={handleQtyChange} />
      <button onClick={() => props.onCheckOut(props.name, Number(qty))}>
        Check Out
      </button>
      <button onClick={() => props.onCheckIn(props.name, Number(qty))}>
        Check In
      </button>
    </div>
  );
}

export default HardwareSet;
