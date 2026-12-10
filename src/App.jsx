import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import ProductCard from "./components/productcard";
import products from "./data/products";
import "./pages/Home.css";
import "./App.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState("home");
  const [previousPage, setPreviousPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [homeView, setHomeView] = useState("all");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewsByProduct, setReviewsByProduct] = useState({});

  const getProductWithReviews = (product) => {
    const submittedReviews = reviewsByProduct[product.id] || [];
    const baseRating =
      typeof product.rating === "number" && Number.isFinite(product.rating)
        ? product.rating
        : null;
    const baseReviewCount =
      typeof product.reviewCount === "number" ? product.reviewCount : 0;
    const baseRatingCount =
      baseRating === null ? 0 : Math.max(baseReviewCount, 1);
    const submittedRatingTotal = submittedReviews.reduce(
      (total, review) => total + review.rating,
      0
    );
    const ratingCount = baseRatingCount + submittedReviews.length;
    const rating =
      ratingCount > 0
        ? Number(
            (
              ((baseRating || 0) * baseRatingCount + submittedRatingTotal) /
              ratingCount
            ).toFixed(1)
          )
        : null;
    const writtenReviewCount = submittedReviews.filter((review) =>
      review.comment.trim()
    ).length;

    return {
      ...product,
      rating,
      reviewCount: baseReviewCount + writtenReviewCount,
    };
  };

  const productsWithReviews = products.map(getProductWithReviews);

  const handleAddToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, qty: quantity }];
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

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setHomeView("all");
    setSelectedProduct(null);
    setActivePage("home");
  };

  const handleNavigate = (view) => {
    setActivePage("home");
    setSelectedProduct(null);
    setSelectedCategory("All");
    setSearchQuery("");
    setHomeView(view);
  };

  const handleSelectProduct = (product) => {
    setPreviousPage(activePage);
    setSelectedProduct(product);
    setActivePage("product");
  };

  const handleSubmitReview = (productId, review) => {
    setReviewsByProduct((previousReviews) => ({
      ...previousReviews,
      [productId]: [...(previousReviews[productId] || []), review],
    }));
  };

  const handleReturnFromProduct = () => {
    setSelectedProduct(null);
    setActivePage(previousPage);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="app">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        activePage={activePage}
        setActivePage={setActivePage}
        selectedCategory={selectedCategory}
        viewMode={homeView}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />

      {activePage === "home" && (
        <Home
          products={productsWithReviews}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          viewMode={homeView}
          setSelectedCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {activePage === "product" && selectedProduct && (
        <ProductDetails
          key={selectedProduct.id}
          product={getProductWithReviews(selectedProduct)}
          reviews={reviewsByProduct[selectedProduct.id] || []}
          isWishlisted={wishlist.some((item) => item.id === selectedProduct.id)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onSubmitReview={handleSubmitReview}
          onBack={handleReturnFromProduct}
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
                <h3>Total: ₹{totalCartPrice.toLocaleString("en-IN")}</h3>
                <button
                  className="checkout-btn"
                  onClick={() => {
                    alert(
                      "Order placed successfully! Thank you for shopping with Zestora."
                    );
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
            <p className="empty-message">
              No saved items in your wishlist yet.
            </p>
          ) : (
            <div className="product-grid">
              {wishlist.map((item) => (
                <ProductCard
                  key={item.id}
                  product={getProductWithReviews(item)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={true}
                  onSelectProduct={handleSelectProduct}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
