import { useState } from "react";
import "./ProductCard.css";

function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
}) {
  const [addedToCart, setAddedToCart] = useState(false);
  const hasRating =
    typeof product.rating === "number" && Number.isFinite(product.rating);
  const reviewCount =
    typeof product.reviewCount === "number" ? product.reviewCount : 0;

  return (
    <article className="product-card">
      <div className="product-image">
        <button
          className="product-image-link"
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`View ${product.title}`}
        >
          <img src={product.image} alt="" />
        </button>
        <button
          className={`wishlist-icon-btn${isWishlisted ? " is-wishlisted" : ""}`}
          type="button"
          onClick={() => onToggleWishlist(product)}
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
        <button
          className="product-title"
          type="button"
          onClick={() => onSelectProduct(product)}
        >
          {product.title}
        </button>

        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
          {typeof product.oldPrice === "number" && (
            <span>₹{product.oldPrice.toLocaleString("en-IN")}</span>
          )}
        </p>

        <p
          className={`discount${product.discount ? "" : " discount-placeholder"}`}
          aria-hidden={!product.discount}
        >
          {product.discount || "\u00a0"}
        </p>
        <p className="rating">
          <span className="rating-stars" aria-hidden="true">
            {hasRating ? "★".repeat(Math.round(product.rating)) : ""}
            {"☆".repeat(5 - (hasRating ? Math.round(product.rating) : 0))}
          </span>
          <span className="rating-score">
            {hasRating ? `${product.rating.toFixed(1)}/5` : "Not rated"}
          </span>
          <span className="rating-reviews">
            {reviewCount > 0 ? `${reviewCount} Reviews` : "No reviews"}
          </span>
        </p>

        <button
          className={`add-cart-btn${addedToCart ? " added" : ""}`}
          type="button"
          onClick={() => {
            onAddToCart(product);
            setAddedToCart(true);
          }}
        >
          {addedToCart ? (
            <>
              <span aria-hidden="true">✓</span> Added to Cart
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 9H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;