import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/products";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetchProductById(id)
      .then((data) => setProduct(data))
      .catch(() => setError("Could not load this product."))
      .finally(() => setLoading(false));
  }, [id]);

  function goBack() {
  if (window.history.state && window.history.state.idx > 0) {
    navigate(-1);
  } else {
    navigate("/");
  }
}

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <div>
        <button className="back-btn" onClick={goBack}>← Back</button>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <button className="back-btn" onClick={goBack}>← Back</button>

      <div className="detail">
        <img src={product.thumbnail} alt={product.title} />

        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="detail-price">
            ${product.price} ⭐ {product.rating}
          </p>
          <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
          <p>
            <strong>Category:</strong>{" "}
            {product.category.replace(/-/g, " ")}
          </p>

          <h3>Description</h3>
          <p>{product.description}</p>

          <h3>Reviews</h3>
          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((review, index) => (
              <div key={index} className="review">
                <strong>{review.reviewerName}</strong> ⭐ {review.rating}
                <p>{review.comment}</p>
              </div>
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;