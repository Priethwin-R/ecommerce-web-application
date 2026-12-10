import products from "../data/products";
import "./Navbar.css";

const categories = ["All", ...new Set(products.map((product) => product.category))];

function Navbar({
  searchQuery,
  setSearchQuery,
  cartCount,
  wishlistCount,
  activePage,
  setActivePage,
  selectedCategory,
  viewMode,
  onNavigate,
  onSelectCategory,
}) {
  const returnHome = () => onNavigate("all");

  return (
    <header className="navbar">
      <div className="navbar-main">
        <button className="logo" onClick={returnHome} aria-label="Zestora home">
          Zestora
        </button>

        <div className="navbar-content">
          <nav className="navbar-links" aria-label="Main navigation">
            <button
              className={
                activePage === "home" && viewMode === "all" ? "active" : ""
              }
              onClick={returnHome}
            >
              Home
            </button>
            <button
              className={
                activePage === "home" && viewMode === "new-arrivals"
                  ? "active"
                  : ""
              }
              onClick={() => onNavigate("new-arrivals")}
            >
              New Arrivals
            </button>
            <button
              className={
                activePage === "home" && viewMode === "offers" ? "active" : ""
              }
              onClick={() => onNavigate("offers")}
            >
              Offers
            </button>
          </nav>

          <div className="nav-actions">
            <label className="search-box">
              <span className="visually-hidden">Search products</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  if (activePage !== "home") setActivePage("home");
                }}
              />
            </label>
            <button
              className="nav-action-button"
              onClick={() => alert("Login feature coming soon!")}
            >
              Login
            </button>
            <button
              className="nav-action-button"
              onClick={() => setActivePage("wishlist")}
            >
              Wishlist <span>{wishlistCount}</span>
            </button>
            <button
              className="nav-action-button nav-cart-button"
              onClick={() => setActivePage("cart")}
            >
              Cart <span>{cartCount}</span>
            </button>
          </div>
        </div>
      </div>

      <nav className="category-nav" aria-label="Shop by category">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            aria-pressed={selectedCategory === category}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
