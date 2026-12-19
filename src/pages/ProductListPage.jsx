import { useEffect } from "react";
import { fetchAllProducts, fetchCategories } from "../api/products";

function ProductListPage() {
  useEffect(() => {
    fetchAllProducts().then((data) => console.log("products", data));
    fetchCategories().then((data) => console.log("categories", data));
  }, []);

  return <h1>Product Listing</h1>;
}

export default ProductListPage;