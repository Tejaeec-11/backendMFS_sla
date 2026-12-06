import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useShop } from "./ShopApp";

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const { orderStoragePrefix } = useShop();
  const order = useMemo(() => {
    try {
      const savedOrder = localStorage.getItem(`${orderStoragePrefix}${orderId}`);
      return savedOrder ? JSON.parse(savedOrder) : null;
    } catch (error) {
      console.error("Could not read the saved order.", error);
      return null;
    }
  }, [orderId, orderStoragePrefix]);

  if (!order) {
    return (
      <section className="message-panel">
        <h1>We couldn’t find that order</h1>
        <p>Check the order link or return to the store to place a new order.</p>
        <Link className="primary-link" to="/">Back to store</Link>
      </section>
    );
  }

  return (
    <section className="confirmation-card">
      <div className="success-mark" aria-hidden="true">✓</div>
      <p className="eyebrow">ORDER RECEIVED</p>
      <h1>Thank you for your order!</h1>
      <p className="confirmation-copy">Your order is confirmed. Keep this order ID for your records.</p>
      <div className="order-id-box">
        <span>ORDER ID</span>
        <strong>{order.id}</strong>
      </div>
      <div className="confirmation-summary">
        <h2>Order summary</h2>
        {order.items.map((item) => (
          <div className="summary-row" key={item.id}>
            <span>{item.title} × {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="summary-total">
          <span>Total paid</span><span>${order.total.toFixed(2)}</span>
        </div>
      </div>
      <Link className="primary-link" to="/">Continue shopping</Link>
    </section>
  );
};

export default OrderConfirmationPage;