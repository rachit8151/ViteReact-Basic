<title>Develop a reusable ProductCard component that accepts name, price, and
description as props and displays them.</title>
import { useState } from 'react'
import Button from './components/Button';
import TextInput from './components/TextInput';
const Practical2_5 = () => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [product, setProduct] = useState([]);

    const pName = (event) => {
        setName(event.target.value);
    };
    const pPrice = (event) => {
        setPrice(event.target.value);
    };
    const pDescription = (event) => {
        setDescription(event.target.value);
    };
    const handleSubmit = () => {
    setProduct({ name, price, description });
  };
    return (
        <div>
           <TextInput
        value={name}
        onChange={pName}
        placeholder="Product Name"
      />
      <TextInput
        value={price}
        onChange={pPrice}
        placeholder="Price"
      />
      <TextInput
        value={description}
        onChange={pDescription}
        placeholder="Description"
      />
      <Button onClick={handleSubmit} title='ProductCard'>Submit</Button>
      {product && (
        <div>
          <h3>Product Card</h3>
          <p>Name: {product.name}</p>
          <p>Price: {product.price}</p>
          <p>Description: {product.description}</p>
        </div>
      )}
        </div>
    )
}
export default Practical2_5;