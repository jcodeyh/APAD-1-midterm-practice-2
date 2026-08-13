import React, { useState } from 'react';

function TeamRoster(props) {
  const [input, setInput] = useState('');
  // Seed the list from props: turn the string array into {id, name} objects.
  const [list, setList] = useState(
    props.initialMembers.map((name, index) => ({ id: index + 1, name: name }))
  );
  // Next id to hand out; kept in state so it never repeats after deletions.
  const [nextId, setNextId] = useState(props.initialMembers.length + 1);

  function handleChange(e) {
    setInput(e.target.value);
  }

  function handleAdd(name) {
    const trimmed = name.trim();
    if (trimmed === '') {
      return;
    }
    // Reject duplicates
    const exists = list.filter((item) => item.name === trimmed).length > 0;
    if (exists) {
      return;
    }
    const obj = { id: nextId, name: trimmed };
    setList([...list, obj]);
    setNextId(nextId + 1);
    setInput('');
  }

  function handleDeleteByName(name) {
    setList(list.filter((item) => item.name !== name.trim()));
    setInput('');
  }

  function handleRemoveById(id) {
    setList(list.filter((item) => item.id !== id));
  }

  return (
    <div>
      <input value={input} onChange={handleChange} />
      <button onClick={() => handleAdd(input)}>Add</button>
      <button onClick={() => handleDeleteByName(input)}>Delete</button>

      {list.length === 0 ? (
        <p>No members yet.</p>
      ) : (
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>&nbsp;
              <button onClick={() => handleRemoveById(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <p>
        {props.teamName} members: {list.length}
      </p>
    </div>
  );
}

export default TeamRoster;
