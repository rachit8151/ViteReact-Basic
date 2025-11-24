import { useState } from "react";

function Practical2_2() {
  const [inputValue, setInputValue] = useState("");

  const handleInput = (event) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = () => {
    alert(`Breaking News: ${inputValue}`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter headline"
        value={inputValue}
        onChange={handleInput}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Practical2_2;