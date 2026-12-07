
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = ({ setPage }) => {

  const { cart } = useContext(CartContext);

  return (
    <>
      <h1>Checkout Page</h1>

      <h2>Order Summary</h2>

      {cart.map((e) => (
        <div key={e.id}>
          <h3>{e.title}</h3>
          <p>Price: ${e.price}</p>
          <p>Quantity: {e.quantity}</p>
        </div>
      ))}

      <button onClick={() => setPage("cart")}>
        Back to Cart
      </button>
    </>
  );
};

export default Checkout;
