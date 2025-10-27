// src/components/ProductList.js
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

// Import local images
import laptopImg from "../assets/laptopImg.avif";
import phoneImg from "../assets/phoneimg.webp";
import headphonesImg from "../assets/headphones.jpeg";

const products = [
  { id: 1, name: "Laptop", price: 800, image: laptopImg },
  { id: 2, name: "Phone", price: 500, image: phoneImg },
  { id: 3, name: "Headphones", price: 150, image: headphonesImg },
];

const ProductList = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            textAlign: "center",
            width: "200px",
          }}
        >
          <img src={product.image} alt={product.name} width="150" />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
