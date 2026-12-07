
import { useState } from "react";
import { CartContext } from "../context/CartContext";

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(
        (e) => e.id === product.id
      );

      if (existing) {
        return prev.map((e) =>
          e.id === product.id
            ? { ...e, quantity: e.quantity + 1 }
            : e
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, quantity }
          : e
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
