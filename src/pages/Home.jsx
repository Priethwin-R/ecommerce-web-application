
import { useEffect } from "react";
import ProductCard from "../components/productcard";

function Home({
  products,
  searchQuery = "",
  selectedCategory,
  viewMode,
  setSelectedCategory,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  onSelectProduct,
}) {
  useEffect(() => {
    if (viewMode !== "all") {
      document
        .getElementById("featured")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [viewMode]);

  const filteredProducts = products
    .filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesOffer =
        viewMode !== "offers" ||
        (typeof item.oldPrice === "number" && item.oldPrice > item.price);

      return matchesCategory && matchesSearch && matchesOffer;
    })
    .sort((first, second) => {
      if (viewMode !== "new-arrivals") return 0;
      const firstId = Number(first.id.slice(first.id.lastIndexOf(":") + 1));
      const secondId = Number(second.id.slice(second.id.lastIndexOf(":") + 1));
      return secondId - firstId;
    });

  const sectionTitle =
    viewMode === "new-arrivals"
      ? "New Arrivals"
      : viewMode === "offers"
        ? "Special Offers"
        : selectedCategory === "All"
          ? "Featured Products"
          : `${selectedCategory} Products`;

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">DISCOVER YOUR STYLE</p>

          <h1>
            Shopping made
            <br />
            simple & special.
          </h1>

          <p>
            Explore everyday essentials, fresh collections
            and products you'll love.
          </p>

          <button
            onClick={() => {
              setSelectedCategory("All");
              document
                .getElementById("featured")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Collection
          </button>
        </div>
      </section>

      <section className="featured-products" id="featured">
        <h2>{sectionTitle}</h2>
        {viewMode === "new-arrivals" && (
          <p className="listing-note">
            Recently added products are shown first.
          </p>
        )}

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.some((w) => w.id === item.id)}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <p className="empty-message">
            No products found matching your selection.
          </p>
        )}
      </section>
    </div>
  );
}

export default Home;
