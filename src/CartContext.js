import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load cart from localStorage if available
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    console.log(savedCart)
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [cartCount, setCartCount] = useState(() => {
    const savedCount = localStorage.getItem("cartCount");
    return savedCount ? Number(savedCount) : 0;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const newCart = [...prev, product];
      localStorage.setItem("cart", JSON.stringify(newCart)); // Save to localStorage
      return newCart;
    });
    setCartCount((prev) => {
      const newCount = prev + 1;
      localStorage.setItem("cartCount", newCount); // Save to localStorage
      return newCount;
    });
  };

  const value = {
    cart,
    cartCount,
    addToCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
