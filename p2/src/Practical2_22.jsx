<title>Build a Result Portal where the user enters marks. Display “Pass” if marks ≥ 40,
otherwise “Fail” using conditional rendering.</title>

import React, { useState } from 'react';

const Practical2_22 = () => {
  const [marks, setMarks] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const numMarks = Number(marks);

    if (numMarks >= 40) {
      setResult('Pass');
    } else {
      setResult('Fail');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter your marks"
          value={marks}
          onChange={(event) => setMarks(event.target.value)}
        />
        <br />
        <button type="submit">Check Result</button>
      </form>

      {result && <p>Result: {result}</p>}
    </div>
  );
};

export default Practical2_22;
