import { useEffect, useState } from "react";
import { fetchAllProducts, fetchCategories } from "../api/products";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Filters from "../components/Filters";

const PAGE_SIZE = 12;

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    Promise.all([fetchAllProducts(), fetchCategories()])
      .then(([productData, categoryData]) => {
        setProducts(productData.products);
        setCategories(categoryData);
      })
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  function handleCategoryChange(slug) {
    if (selectedCategories.includes(slug)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== slug));
    } else {
      setSelectedCategories([...selectedCategories, slug]);
    }
    setPage(1);
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const filteredProducts = products.filter((product) => {
    if (selectedCategories.length === 0) return true;
    return selectedCategories.includes(product.category);
  });

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visibleProducts = filteredProducts.slice(start, start + PAGE_SIZE);

  return (
    <div className="layout">
      <Filters
        categories={categories}
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
      />

      <div className="content">
        {visibleProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}

export default ProductListPage;