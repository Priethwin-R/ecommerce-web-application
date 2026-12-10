import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductCard from "./components/productcard";
import "./pages/Home.css";
import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {activePage === "home" && (
        <Home
          searchQuery={searchQuery}
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {activePage === "cart" && (
        <div className="subpage-container">
          <div className="subpage-header">
            <h2>Your Shopping Cart ({totalCartItems} items)</h2>
            <button className="back-btn" onClick={() => setActivePage("home")}>
              ← Back to Shop
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-message">Your cart is currently empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <h3>{item.title}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>
                  </div>

                  <div className="qty-controls">
                    <button onClick={() => handleUpdateQty(item.id, -1)}>
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => handleUpdateQty(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="cart-summary">
                <h3>
                  Total: ₹{totalCartPrice.toLocaleString("en-IN")}
                </h3>
                <button
                  className="checkout-btn"
                  onClick={() => {
                    alert("Order placed successfully! Thank you for shopping with Zestora.");
                    setCart([]);
                    setActivePage("home");
                  }}
                >
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {activePage === "wishlist" && (
        <div className="subpage-container">
          <div className="subpage-header">
            <h2>Your Wishlist ({wishlist.length})</h2>
            <button className="back-btn" onClick={() => setActivePage("home")}>
              ← Back to Shop
            </button>
          </div>

          {wishlist.length === 0 ? (
            <p className="empty-message">No saved items in your wishlist yet.</p>
          ) : (
            <div className="product-grid">
              {wishlist.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={true}
                  onSelectProduct={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <div>
              <p className="tagline" style={{ marginBottom: "6px" }}>
                {selectedProduct.category.toUpperCase()}
              </p>
              <h2 style={{ color: "#243d36", marginBottom: "10px" }}>
                {selectedProduct.title}
              </h2>
              {selectedProduct.rating != null && (
                <p className="rating" style={{ marginBottom: "10px" }}>
                  ⭐ {selectedProduct.rating}
                </p>
              )}
              <p
                style={{
                  color: "#555555",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  marginBottom: "14px",
                }}
              >
                {selectedProduct.description}
              </p>
              <p className="product-price" style={{ fontSize: "20px", marginBottom: "15px" }}>
                ₹{selectedProduct.price.toLocaleString("en-IN")}
                {typeof selectedProduct.oldPrice === "number" && (
                  <span>
                    ₹{selectedProduct.oldPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </p>
              <button
                className="checkout-btn"
                onClick={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;