// src/components/Header.js
import React from "react";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", borderBottom: "1px solid #ccc" }}>
      <h1>Shopping Cart App</h1>
      <div style={{ position: "relative", fontSize: "24px", cursor: "pointer" }}>
        <FaShoppingCart />
        {totalItems > 0 && (
          <span style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "14px"
          }}>
            {totalItems}
          </span>
        )}
      </div>
    </header>
  );
};

export default Header;
