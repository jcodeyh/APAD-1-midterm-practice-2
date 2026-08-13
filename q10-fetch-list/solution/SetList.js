import React, { useState, useEffect } from 'react';

function SetList(props) {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');

  // Empty dependency array => runs once, on mount (componentDidMount).
  useEffect(() => {
    fetch(props.url)
      .then((response) => response.json())
      .then((data) => {
        setSets(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load data.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error !== '') {
    return <p>{error}</p>;
  }

  const visible = sets.filter((set) =>
    set.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {visible.map((set) => (
          <li key={set.name}>
            {set.name}: {set.available} available
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SetList;
