import React, { useState } from 'react';
import RatingButton from './RatingButton';

function RatingPicker(props) {
  // The parent is the single source of truth for the selection.
  const [choice, setChoice] = useState(null);

  return (
    <div>
      <p>{props.question}</p>

      {props.labels.map((label) => (
        <RatingButton
          key={label}
          label={label}
          selected={choice === label}
          onSelect={() => setChoice(label)}
        />
      ))}

      {choice === null ? <p>No rating yet.</p> : <p>You chose: {choice}</p>}

      {choice !== null && <button onClick={() => setChoice(null)}>Clear</button>}
    </div>
  );
}

export default RatingPicker;
