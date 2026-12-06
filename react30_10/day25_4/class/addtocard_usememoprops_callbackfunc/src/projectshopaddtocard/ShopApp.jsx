import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import CartPage from "./CartPage";
import OrderConfirmationPage from "./OrderConfirmationPage";
import ProductPage from "./ProductPage";
import "./shop.css";

const ShopContext = createContext(null);
const CART_STORAGE_KEY = "products-process-cart";
const ORDER_STORAGE_PREFIX = "products-process-order-";

const readCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    return [];
  }
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("Shop pages must be rendered inside ShopApp.");
  }
  return context;
};

const ShopLayout = () => {
  const { cart, cartCount } = useShop();

  return (
    <>
      <header className="shop-header">
        <Link className="shop-brand" to="/">DailyCart</Link>
        <nav aria-label="Main navigation">
          <Link to="/">Products</Link>
          <Link className="cart-link" to="/cart">
            Cart <span className="cart-count">{cartCount}</span>
          </Link>
        </nav>
      </header>
      <main className="shop-main">
        <Routes>
          <Route path="/" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="shop-footer">Thoughtful finds, delivered to you.</footer>
    </>
  );
};

const NotFoundPage = () => (
  <section className="message-panel">
    <h1>Page not found</h1>
    <Link className="primary-link" to="/">Continue shopping</Link>
  </section>
);

const ShopApp = () => {
  const [cart, setCart] = useState(readCart);
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    );
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const placeOrder = () => {
    if (cart.length === 0) return null;

    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`;
    const order = {
      id: orderId,
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      placedAt: new Date().toISOString(),
    };

    localStorage.setItem(`${ORDER_STORAGE_PREFIX}${orderId}`, JSON.stringify(order));
    setCart([]);
    return orderId;
  };

  const contextValue = {
    cart,
    cartCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    placeOrder,
    orderStoragePrefix: ORDER_STORAGE_PREFIX,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      <BrowserRouter>
        <ShopLayout />
      </BrowserRouter>
    </ShopContext.Provider>
  );
};

export default ShopApp;