import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={"/product/" + product.id} className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>
        ${product.price} ⭐ {product.rating}
      </p>
    </Link>
  );
}

export default ProductCard;