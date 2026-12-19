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
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    Promise.all([fetchAllProducts(), fetchCategories()])
      .then(([productData, categoryData]) => {
        setProducts(productData.products);
        setCategories(categoryData);
      })
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  function toggleItem(list, item) {
    if (list.includes(item)) {
      return list.filter((i) => i !== item);
    }
    return [...list, item];
  }

  function handleCategoryChange(slug) {
    setSelectedCategories(toggleItem(selectedCategories, slug));
    setPage(1);
  }

  function handleBrandChange(brand) {
    setSelectedBrands(toggleItem(selectedBrands, brand));
    setPage(1);
  }

  function handlePriceApply(min, max) {
    setMinPrice(min);
    setMaxPrice(max);
    setPage(1);
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  // unique brands from all products (some products have no brand)
  const brands = [];
  products.forEach((product) => {
    if (product.brand && !brands.includes(product.brand)) {
      brands.push(product.brand);
    }
  });
  brands.sort();

  const filteredProducts = products.filter((product) => {
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(product.category)
    ) {
      return false;
    }
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }
    if (minPrice !== "" && product.price < Number(minPrice)) {
      return false;
    }
    if (maxPrice !== "" && product.price > Number(maxPrice)) {
      return false;
    }
    return true;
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
        brands={brands}
        selectedBrands={selectedBrands}
        onBrandChange={handleBrandChange}
        onPriceApply={handlePriceApply}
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