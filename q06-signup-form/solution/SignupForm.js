import React, { useState } from 'react';

function SignupForm(props) {
  // The whole form lives in ONE object (ObjectExample.js pattern).
  const [form, setForm] = useState({
    name: '',
    email: '',
    major: props.majors[0],
    standing: '',
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Computed key: [field] picks which property to replace.
  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // without this the page reloads and state is lost
    if (form.name.trim() === '' || form.email.trim() === '' || !form.agree) {
      setSubmitted(false);
      setError('Please complete the form.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </label>
      <br />

      <label>
        Email:
        <input
          type="text"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </label>
      <br />

      <label>
        Major:
        <select
          value={form.major}
          onChange={(e) => handleChange('major', e.target.value)}
        >
          {props.majors.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
      </label>
      <br />

      {/* One shared name= so only a single radio can be selected */}
      {props.standings.map((standing) => (
        <div key={standing}>
          {/* Nesting the input inside the label makes the text clickable too */}
          <label>
            <input
              type="radio"
              name="standing"
              value={standing}
              checked={form.standing === standing}
              onChange={(e) => handleChange('standing', e.target.value)}
            />
            {standing}
          </label>
        </div>
      ))}

      <label>
        <input
          type="checkbox"
          checked={form.agree}
          onChange={(e) => handleChange('agree', e.target.checked)}
        />
        I agree to the terms
      </label>
      <br />

      <button type="submit">Submit</button>

      {error !== '' && <p>{error}</p>}
      {submitted && (
        <p>
          {form.name} ({form.email}) - {form.major}, {form.standing}
        </p>
      )}
    </form>
  );
}

export default SignupForm;
