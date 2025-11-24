<title>For an online store, display “In Stock” if quantity grater 0, otherwise show “Out of Stock”
for each product.</title>

import React from 'react';

const Practical2_24 = () => {
  // Step 1: Sample product list with name and quantity
  const products = [
    { name: 'Mobile', quantity: 5 },
    { name: 'Headphones', quantity: 0 },
    { name: 'Charger', quantity: 3 },
    { name: 'Laptop', quantity: 0 }
  ];

  return (
    <div>

      {/* Step 2: Loop through products and display status */}
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - 
            {product.quantity > 0 ? (
              <span style={{ color: 'green' }}> In Stock</span>
            ) : (
              <span style={{ color: 'red' }}> Out of Stock</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Practical2_24;
