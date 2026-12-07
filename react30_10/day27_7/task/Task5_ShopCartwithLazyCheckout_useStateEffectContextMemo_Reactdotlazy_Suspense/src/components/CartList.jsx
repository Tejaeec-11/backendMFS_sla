
import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

const CartList = ({ setPage }) => {

  const { cart, updateQuantity } = useContext(CartContext);

  // Calculate total cart amount
  const totalAmount = useMemo(() => {
    return cart.reduce(
      (total, e) => total + e.price * e.quantity,
      0
    );
  }, [cart]);

  return (
    <>
      <h1>Shopping Cart</h1>

      {cart.length > 0 ? (
        cart.map((e) => (
          <div key={e.id}>
            <h3>{e.title}</h3>
            <p>Price: ${e.price}</p>
            <p>Quantity: {e.quantity}</p>

            <button
              disabled={e.quantity === 1}
              onClick={() =>
                updateQuantity(e.id, e.quantity - 1)
              }
            >
              -
            </button>

            <button
              onClick={() =>
                updateQuantity(e.id, e.quantity + 1)
              }
            >
              +
            </button>
          </div>
        ))
      ) : (
        <h2>Your cart is empty</h2>
      )}

      <h2>Total Amount: ${totalAmount.toFixed(2)}</h2>

      {cart.length > 0 && (
        <button onClick={() => setPage("checkout")}>
          Checkout
        </button>
      )}
    </>
  );
};

export default CartList;
