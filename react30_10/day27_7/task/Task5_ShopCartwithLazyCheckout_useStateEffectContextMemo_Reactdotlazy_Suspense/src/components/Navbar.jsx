
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = ({ setPage }) => {

  const { cart } = useContext(CartContext);

  // Calculate cart item count
  const cartCount = cart.reduce(
    (total, e) => total + e.quantity,
    0
  );

  return (
    <>
      <h2>Shopping Application</h2>

      <button onClick={() => setPage("home")}>
        Home
      </button>

      <button onClick={() => setPage("cart")}>
        Cart ({cartCount})
      </button>
    </>
  );
};

export default Navbar;
