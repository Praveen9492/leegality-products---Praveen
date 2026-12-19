import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/products";
import Pagination from "../components/Pagination";
import Stars from "../components/Stars";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState({ id: null, product: null, error: "" });
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    fetchProductById(id)
      .then((data) => setResult({ id: id, product: data, error: "" }))
      .catch(() =>
        setResult({ id: id, product: null, error: "Could not load this product." })
      );
  }, [id]);

  function goBack() {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  // still loading if the data we hold is not for the current id
  const loading = result.id !== id;
  const product = result.product;
  const error = result.error;

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <div>
        <button className="back-btn" onClick={goBack}>← Back</button>
        <p>{error}</p>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={goBack}>← Back</button>

      <div className="detail-card">
        <div className="detail-left">
          <img src={images[imageIndex] || images[0]} alt={product.title} />

          <Pagination
            page={imageIndex + 1}
            totalPages={images.length}
            onPageChange={(p) => setImageIndex(p - 1)}
          />
        </div>

        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="detail-price">
            ${product.price} <Stars rating={product.rating} />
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
                <strong>{review.reviewerName}</strong>{" "}
                <Stars rating={review.rating} />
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