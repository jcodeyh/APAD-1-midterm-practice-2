import React, { useState } from 'react';

function VoteCounter(props) {
  // Each rendered <VoteCounter /> gets its own copy of this state.
  const [votes, setVotes] = useState(props.initialVotes);

  const handleVote = () => {
    setVotes(votes + props.step);
  };

  const handleUndo = () => {
    setVotes(Math.max(0, votes - props.step));
  };

  const handleReset = () => {
    setVotes(props.initialVotes);
  };

  return (
    <div>
      <p>
        {props.candidate}: {votes} votes
      </p>
      <button onClick={handleVote}>Vote</button>
      {votes > 0 && <button onClick={handleUndo}>Undo</button>}
      <button onClick={handleReset}>Reset</button>
      {votes >= props.winningVotes && <p>{props.candidate} is winning!</p>}
    </div>
  );
}

export default VoteCounter;
