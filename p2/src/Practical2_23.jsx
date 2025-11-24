<title>Create a shopping cart with multiple product prices (e.g., mobile ₹700, headphones
₹400, charger ₹300). Calculate total value and display “You got a discount!” only if it
exceeds ₹1000.</title>

import React, { useState } from 'react';

const Practical2_23 = () => {
  // Step 1: Prices of products
  const mobilePrice = 700;
  const headphonesPrice = 400;
  const chargerPrice = 300;

  // Step 2: State to track if product is selected (true/false)
  const [mobile, setMobile] = useState(false);
  const [headphones, setHeadphones] = useState(false);
  const [charger, setCharger] = useState(false);
  const [total, setTotal] = useState(0);

  // Step 3: Calculate total when form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();

    let sum = 0;

    if (mobile) sum += mobilePrice;
    if (headphones) sum += headphonesPrice;
    if (charger) sum += chargerPrice;

    setTotal(sum);
  };

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <label>
          <input
            type="checkbox"
            checked={mobile}
            onChange={(e) => setMobile(e.target.checked)}
          />
          Mobile - ₹700
        </label>
        <br />

        <label>
          <input
            type="checkbox"
            checked={headphones}
            onChange={(e) => setHeadphones(e.target.checked)}
          />
          Headphones - ₹400
        </label>
        <br />

        <label>
          <input
            type="checkbox"
            checked={charger}
            onChange={(e) => setCharger(e.target.checked)}
          />
          Charger - ₹300
        </label>
        <br />

        <button type="submit">Calculate Total</button>
      </form>

      {/* Step 4: Display result */}
      {total > 0 && (
        <div>
          <p>Total: ₹{total}</p>
          {total > 1000 && <p>You got a discount!</p>}
        </div>
      )}
    </div>
  );
};

export default Practical2_23;
