<title>Design a cart system where users add items with prices. 
Display the total bill dynamically and show “Free Delivery!” 
if the bill exceeds ₹500.</title>

import { useState } from "react";
const Practical2_15 = () => {
    const [itemName, setItemName] = useState("");
    const [itemPrice, setItemPrice] = useState("")
    const [cart, setCart] = useState([])

    const addItem = () => {
        const newItem = {
            name: itemName,
            price: parseFloat(itemPrice)
        }
        setCart([...cart, newItem]);
        setItemName("")
        setItemPrice(0)
    }

    const totalBill = cart.reduce((acc, item) => acc + item.price, 0);
    let deliveryMessage = null;
    if (totalBill > 500) {
        deliveryMessage = <p> Free Delivery!</p>;
    }

    return (
        <div>
         <h2>Cart System</h2>
            <input type="text" placeholder="Item name" value={itemName} 
                onChange={(event) => setItemName(event.target.value)} />
            <input type="number" placeholder="Price (₹)" value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)} />
            <button onClick={addItem}> Add </button>

            <h2>cart item</h2>
            {cart.map((item, index) => (
                <div key={index}>
                    {item.name} : ₹{item.price}
                </div>
            ))}

            <h3>Total: ₹{totalBill.toFixed(2)}</h3>
            {deliveryMessage}
      </div>
    )
}
export default Practical2_15;