import React from 'react';

// Stateless child. Everything it knows comes from props,
// and the only thing it does is call the function its parent gave it.
function RatingButton(props) {
  return (
    <button onClick={props.onSelect}>
      {props.selected ? `* ${props.label} *` : props.label}
    </button>
  );
}

export default RatingButton;
