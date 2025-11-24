<title>Develop a Temperature Converter App where entering Celsius 
automatically updates the Fahrenheit value using onChange events.</title>

import { useState } from 'react';
const Practical2_19 = () => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const handleCelsius = (event) => {
    setCelsius(event.target.value)
    const f = (parseFloat(celsius) * 9/5) + 32;
    setFahrenheit(parseFloat(f))
  }

  return (
    <div>
      <h2>Temperature Converter</h2>
      <lable> Celsius
        <input type='number' placeholder='Celsius' value={celsius} 
        onChange={handleCelsius} />
      </lable>
      <label> Fahrenheit {fahrenheit}</label>
    </div>
  )
}
export default Practical2_19