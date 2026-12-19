import { useParams, Link } from "react-router-dom";

function ProductDetailPage() {
  const { id } = useParams();

  return (
    <div>
      <Link to="/">← Back</Link>
      <h1>Product Detail</h1>
      <p>Product id: {id}</p>
    </div>
  );
}

export default ProductDetailPage;