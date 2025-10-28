import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/150?text=Aloe+Vera", category: "Succulent" },
  { id: 2, name: "Snake Plant", price: 12, image: "https://via.placeholder.com/150?text=Snake+Plant", category: "Indoor" },
  { id: 3, name: "Peace Lily", price: 15, image: "https://via.placeholder.com/150?text=Peace+Lily", category: "Flowering" },
  { id: 4, name: "Spider Plant", price: 8, image: "https://via.placeholder.com/150?text=Spider+Plant", category: "Indoor" },
  { id: 5, name: "Jade Plant", price: 11, image: "https://via.placeholder.com/150?text=Jade+Plant", category: "Succulent" },
  { id: 6, name: "Orchid", price: 20, image: "https://via.placeholder.com/150?text=Orchid", category: "Flowering" },
];

export default function App() {
  const [page, setPage] = useState("landing");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="app">
      <header className="header">
        <h1 onClick={() => setPage("landing")}>🌿 Plantify</h1>
        <nav>
          <button onClick={() => setPage("products")}>Products</button>
          <button onClick={() => setPage("cart")}>🛒 Cart ({totalItems})</button>
        </nav>
      </header>

      {page === "landing" && (
        <section className="landing">
          <div className="overlay">
            <h2>Welcome to Plantify</h2>
            <p>Bringing nature closer — one plant at a time.</p>
            <button onClick={() => setPage("products")}>Get Started</button>
          </div>
        </section>
      )}

      {page === "products" && (
        <section className="products">
          <h2>Our Collection</h2>
          <div className="product-grid">
            {products.map((p) => (
              <div key={p.id} className="card">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p>${p.price}</p>
                <small>{p.category}</small>
                <button
                  onClick={() => addToCart(p)}
                  disabled={cart.find((item) => item.id === p.id)}
                >
                  {cart.find((item) => item.id === p.id)
                    ? "Added to Cart"
                    : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "cart" && (
        <section className="cart">
          <h2>Your Shopping Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <ul>
                {cart.map((item) => (
                  <li key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-details">
                      <h4>{item.name}</h4>
                      <p>${item.price} each</p>
                      <div className="cart-buttons">
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                        <button onClick={() => removeItem(item.id)}>🗑️</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-summary">
                <p>Total Items: {totalItems}</p>
                <p>Total Cost: ${totalCost.toFixed(2)}</p>
                <button className="checkout">Checkout – Coming Soon!</button>
                <button onClick={() => setPage("products")} className="continue">
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
