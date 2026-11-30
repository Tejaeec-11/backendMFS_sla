import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, totalPrice } = useContext(CartContext);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-5">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="border rounded p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => decreaseQuantity(item.id)} className="border px-3 py-1 rounded">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)} className="border px-3 py-1 rounded">+</button>
                  <button onClick={() => removeFromCart(item.id)} className="bg-red-600 text-white px-3 py-1 rounded">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xl font-bold mt-5">Total: ₹{totalPrice.toLocaleString("en-IN")}</p>
          <button onClick={clearCart} className="bg-gray-800 text-white px-4 py-2 rounded mt-3">Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
