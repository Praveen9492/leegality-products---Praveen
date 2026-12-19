import { Link } from "react-router-dom";
import Stars from "./Stars";

function ProductCard({ product }) {
  return (
    <Link to={"/product/" + product.id} className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <div className="card-meta">
        <span className="price">${product.price}</span>
        <Stars rating={product.rating} />
      </div>
    </Link>
  );
}

export default ProductCard;