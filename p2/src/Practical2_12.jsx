import { useState, useEffect } from 'react';

const Practical2_12 = () => {
  const fruites = [
    "apple", "banana", "blueberry", "cherry", "grape", "mango", "orange",
    "peach", "pineapple", "strawberry", "watermelon",
  ];

  const [input, setInput] = useState("");
  const [suggest, setSuggest] = useState([]);

  useEffect(() => {
    if (input) {
        const filterSuggest = fruites.filter(fruites =>
        fruites.toLowerCase().includes(input.toLowerCase())
    );
    setSuggest(filterSuggest);
    } else {
    setSuggest([]);
    }
  }, [input]);

  return (
    <div>
      <h3>Search Fruits</h3>
      <input
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Type to search..."
      />

        {suggest.map((item, index) => (
          <p
            key={index}
            onClick={() => setInput(item)}
          >
            {item}
          </p>
        ))}
    </div>
  )
}
export default Practical2_12;