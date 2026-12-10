import "./ProductCard.css";

function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
}) {
  return (
    <article className="product-card">
      <div
        className="product-image"
        onClick={() => onSelectProduct(product)}
        style={{ cursor: "pointer" }}
      >
        <img src={product.image} alt={product.title} />
        <button
          className={`wishlist-icon-btn${isWishlisted ? " is-wishlisted" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleWishlist(product);
          }}
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
          aria-label={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
          aria-pressed={isWishlisted}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <h3
          onClick={() => onSelectProduct(product)}
          style={{ cursor: "pointer" }}
        >
          {product.title}
        </h3>

        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}{" "}
          {typeof product.oldPrice === "number" && (
            <span>₹{product.oldPrice.toLocaleString("en-IN")}</span>
          )}
        </p>

        {product.discount && <p className="discount">{product.discount}</p>}
        {product.rating != null && (
          <p className="rating">⭐ {product.rating}</p>
        )}

        <button
          className="add-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;