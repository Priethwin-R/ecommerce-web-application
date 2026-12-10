import { useState } from "react";
import "./ProductDetails.css";

function ProductDetails({
  product,
  reviews,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onSubmitReview,
  onBack,
}) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const discount =
    product.discount ||
    (typeof product.oldPrice === "number"
      ? `${Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )}% OFF`
      : null);
  const hasRating =
    typeof product.rating === "number" && Number.isFinite(product.rating);
  const reviewCount =
    typeof product.reviewCount === "number" ? product.reviewCount : 0;
  const writtenReviews = reviews.filter((review) => review.comment.trim());

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    if (selectedRating === 0) return;

    onSubmitReview(product.id, {
      rating: selectedRating,
      comment: reviewText.trim(),
    });
    setSelectedRating(0);
    setReviewText("");
    setReviewSubmitted(true);
  };

  return (
    <main className="product-details-page">
      <button className="details-back-button" type="button" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to Products
      </button>

      <section className="product-details" aria-label="Product information">
        <div className="details-image-wrap">
          <img
            className="details-image"
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>
          <h1>{product.title}</h1>

          <p className="details-rating">
            <span className="rating-stars" aria-hidden="true">
              {hasRating ? "★".repeat(Math.round(product.rating)) : ""}
              {"☆".repeat(5 - (hasRating ? Math.round(product.rating) : 0))}
            </span>
            <span>
              {hasRating ? `${product.rating.toFixed(1)}/5` : "Not rated"}
            </span>
            <span className="details-review-count">
              {reviewCount > 0 ? `${reviewCount} Reviews` : "No reviews"}
            </span>
          </p>

          <div className="details-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            {typeof product.oldPrice === "number" && (
              <span className="details-old-price">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
            )}
            {discount && <span className="details-discount">{discount}</span>}
          </div>

          {product.availability && (
            <p className="details-availability">{product.availability}</p>
          )}

          <div className="details-divider" />
          <h2>Product Description</h2>
          <p className="details-description">{product.description}</p>

          <div className="details-purchase">
            <div
              className="details-quantity"
              role="group"
              aria-label="Quantity"
            >
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((current) => current + 1)}
              >
                +
              </button>
            </div>

            <button
              className={`details-cart-button${addedToCart ? " added" : ""}`}
              type="button"
              onClick={() => {
                onAddToCart(product, quantity);
                setAddedToCart(true);
              }}
            >
              {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            <button
              className={`details-wishlist-button${isWishlisted ? " wishlisted" : ""}`}
              type="button"
              aria-pressed={isWishlisted}
              onClick={() => onToggleWishlist(product)}
            >
              {isWishlisted ? "♥ Saved to Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </section>

      <section className="product-reviews" aria-labelledby="reviews-heading">
        <div className="reviews-heading">
          <div>
            <p className="details-category">Share your experience</p>
            <h2 id="reviews-heading">Ratings &amp; Reviews</h2>
          </div>
          <p>
            {reviewCount > 0
              ? `${reviewCount} reviews`
              : "No reviews yet"}
          </p>
        </div>

        <form className="review-form" onSubmit={handleReviewSubmit}>
          <fieldset>
            <legend>Your rating</legend>
            <div className="review-star-picker">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  className={rating <= selectedRating ? "selected" : ""}
                  type="button"
                  aria-label={`${rating} star${rating === 1 ? "" : "s"}`}
                  aria-pressed={selectedRating === rating}
                  onClick={() => {
                    setSelectedRating(rating);
                    setReviewSubmitted(false);
                  }}
                >
                  ★
                </button>
              ))}
            </div>
          </fieldset>

          <label htmlFor="product-review">Write a review (optional)</label>
          <textarea
            id="product-review"
            value={reviewText}
            maxLength={500}
            placeholder="What did you think about this product?"
            onChange={(event) => {
              setReviewText(event.target.value);
              setReviewSubmitted(false);
            }}
          />

          <div className="review-form-footer">
            <span>Ratings and reviews are saved for this session.</span>
            <button type="submit" disabled={selectedRating === 0}>
              Submit Rating
            </button>
          </div>
          <p className="review-confirmation" role="status">
            {reviewSubmitted ? "Thanks! Your rating has been added." : ""}
          </p>
        </form>

        <div className="written-reviews">
          <h3>Written reviews</h3>
          {writtenReviews.length === 0 ? (
            <p className="no-written-reviews">
              No written reviews yet. You can be the first to share one.
            </p>
          ) : (
            writtenReviews.map((review, index) => (
              <article className="written-review" key={`${review.rating}-${index}`}>
                <div className="written-review-rating">
                  <span className="rating-stars" aria-hidden="true">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                  <span>{review.rating}/5</span>
                </div>
                <p>{review.comment}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
