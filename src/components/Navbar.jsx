import "./Navbar.css";

function Navbar({
  searchQuery,
  setSearchQuery,
  cartCount,
  wishlistCount,
  activePage,
  setActivePage,
}) {
  return (
    <header className="navbar">
      <div
        className="logo"
        style={{ cursor: "pointer" }}
        onClick={() => setActivePage("home")}
      >
        Zestora
      </div>

      <nav>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActivePage("home");
          }}
        >
          Home
        </a>
        <a
          href="#categories"
          onClick={(e) => {
            e.preventDefault();
            setActivePage("home");
          }}
        >
          Categories
        </a>
        <a
          href="#featured"
          onClick={(e) => {
            e.preventDefault();
            setActivePage("home");
          }}
        >
          New Arrivals
        </a>
        <a
          href="#offers"
          onClick={(e) => {
            e.preventDefault();
            setActivePage("home");
          }}
        >
          Offers
        </a>
      </nav>

      <div className="nav-actions">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (activePage !== "home") setActivePage("home");
          }}
        />
        <button onClick={() => alert("Login feature coming soon!")}>Login</button>
        <button onClick={() => setActivePage("wishlist")}>
          Wishlist ({wishlistCount})
        </button>
        <button onClick={() => setActivePage("cart")}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}

export default Navbar;