
import { useState } from "react";
import ProductCard from "../components/productcard";
import products from "../data/products";

function Home({
  searchQuery = "",
  onAddToCart,
  wishlist,
  onToggleWishlist,
  onSelectProduct,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Fashion",
    "Electronics",
    "Home Decor",
    "Beauty",
    "Sports & Fitness",
    "Footwear",
    "Bags & Accessories",
    "Kitchen Appliances",
    "Furniture",
    "Toys & Games",
    "Stationery",
    "Grocery & Essentials",
  ];

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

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

          <button onClick={() => setSelectedCategory("All")}>
            Explore Collection
          </button>
        </div>
      </section>

      <section className="categories" id="categories">
        <h2>Explore Categories</h2>

        <div className="category-list">
          {categories.map((category) => (
            <div
              key={category}
              className={
                selectedCategory === category ? "active-category" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </div>
          ))}
        </div>
      </section>

      <section className="featured-products" id="featured">
        <h2>
          {selectedCategory === "All"
            ? "Featured Products"
            : `${selectedCategory} Products`}
        </h2>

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
