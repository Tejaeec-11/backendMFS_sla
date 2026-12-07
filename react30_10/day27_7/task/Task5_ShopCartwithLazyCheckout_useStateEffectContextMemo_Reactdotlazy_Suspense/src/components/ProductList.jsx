
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductList = ({ datas }) => {

  const { addToCart } = useContext(CartContext);

  return (
    <>
      <div>
        <h3>{datas.title}</h3>
        <p>Price: ${datas.price}</p>

        <button onClick={() => addToCart(datas)}>
          Add to Cart
        </button>
      </div>
    </>
  );
};

export default ProductList;

