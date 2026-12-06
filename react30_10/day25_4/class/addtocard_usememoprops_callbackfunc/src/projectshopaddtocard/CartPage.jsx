import { Link, useNavigate } from "react-router-dom";
import { useShop } from "./ShopApp";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, placeOrder } = useShop();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    const orderId = placeOrder();
    if (orderId) navigate(`/order-confirmation/${encodeURIComponent(orderId)}`);
  };

  if (cart.length === 0) {
    return (
      <section className="message-panel empty-cart">
        <span className="empty-cart-icon" aria-hidden="true">🛍</span>
        <h1>Your cart is waiting</h1>
        <p>Add a few products and they’ll show up here.</p>
        <Link className="primary-link" to="/">Browse products</Link>
      </section>
    );
  }

  return (
    <section>
      <div className="section-heading cart-heading">
        <div>
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h1>Your cart</h1>
        </div>
        <Link className="text-link" to="/">Continue shopping</Link>
      </div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info">
                <p className="product-category">{item.category}</p>
                <h2>{item.title}</h2>
                <span className="product-price">${item.price.toFixed(2)}</span>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                <button
                  aria-label={`Decrease ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >−</button>
                <span>{item.quantity}</span>
                <button
                  aria-label={`Increase ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >+</button>
              </div>
              <button
                className="remove-button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.title} from cart`}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span><span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span><span className="free-shipping">FREE</span>
          </div>
          <div className="summary-total">
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout-button" onClick={handleCheckout}>
            Place order
          </button>
          <p className="checkout-note">Your order confirmation and order ID will appear next.</p>
        </aside>
      </div>
    </section>
  );
};

export default CartPage;