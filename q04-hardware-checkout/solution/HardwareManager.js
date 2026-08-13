import React, { useState } from 'react';
import HardwareSet from './HardwareSet';

function HardwareManager(props) {
  // Parent owns the data. Children only send requests up through callbacks.
  const [sets, setSets] = useState(props.initialSets);

  const handleCheckOut = (name, qty) => {
    if (!qty || qty <= 0) {
      return;
    }
    setSets(
      sets.map((set) => {
        if (set.name !== name) {
          return set;
        }
        // Can never take more than is actually available.
        const taken = Math.min(qty, set.available);
        return { ...set, available: set.available - taken };
      })
    );
  };

  const handleCheckIn = (name, qty) => {
    if (!qty || qty <= 0) {
      return;
    }
    setSets(
      sets.map((set) => {
        if (set.name !== name) {
          return set;
        }
        // Can never push available above capacity.
        const returned = Math.min(qty, set.capacity - set.available);
        return { ...set, available: set.available + returned };
      })
    );
  };

  const totalAvailable = sets.reduce((sum, set) => sum + set.available, 0);

  return (
    <div>
      {sets.map((set) => (
        <HardwareSet
          key={set.name}
          name={set.name}
          capacity={set.capacity}
          available={set.available}
          onCheckOut={handleCheckOut}
          onCheckIn={handleCheckIn}
        />
      ))}
      <p>
        {props.projectName} total available: {totalAvailable}
      </p>
    </div>
  );
}

export default HardwareManager;
