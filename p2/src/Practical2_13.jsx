import React, { useState } from "react";

const Practical2_13 = () => {
  const [mode, setMode] = useState(true); // false = Light, true = Dark

  const darkStyle = {
    backgroundColor: "#121212",
    color: "#ffffff",
    minHeight: "100vh",
    padding: "20px",
  };

  const lightStyle = {
    backgroundColor: "#ffffff",
    color: "#000000",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={mode ? darkStyle : lightStyle}>
      <h2>{mode ? "Dark Mode" : "Light Mode"}</h2>

      <label>
        <input
          type="checkbox"
          checked={mode}
          onChange={() => setMode(!mode)}
        />
        {" "}Toggle Mode
      </label>
    </div>
  );
};

export default Practical2_13;
