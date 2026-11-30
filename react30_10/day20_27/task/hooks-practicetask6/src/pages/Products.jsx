import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Products = () => {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Headphones", price: 2000 },
    { id: 3, name: "Smart Watch", price: 3500 },
    { id: 4, name: "Keyboard", price: 1200 },
    { id: 5, name: "Mouse", price: 700 },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-5">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border rounded p-4">
            <h2 className="font-semibold">{product.name}</h2>
            <p className="my-2">₹{product.price.toLocaleString("en-IN")}</p>
            <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
