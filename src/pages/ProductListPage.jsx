import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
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
  const [searchParams, setSearchParams] = useSearchParams();

  // read filters from the URL
  const selectedCategories = searchParams.getAll("category");
  const selectedBrands = searchParams.getAll("brand");
  const minPrice = searchParams.get("min") || "";
  const maxPrice = searchParams.get("max") || "";
  const page = Number(searchParams.get("page")) || 1;
  const query = searchParams.get("q") || "";

  useEffect(() => {
    Promise.all([fetchAllProducts(), fetchCategories()])
      .then(([productData, categoryData]) => {
        setProducts(productData.products);
        setCategories(categoryData);
      })
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  // build a new URL from the current one, with some changes
  function updateParams(changes) {
    const params = new URLSearchParams(searchParams);
    Object.keys(changes).forEach((key) => {
      params.delete(key);
      const value = changes[key];
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else if (value) {
        params.set(key, value);
      }
    });
    setSearchParams(params);
  }

  function toggleItem(list, item) {
    if (list.includes(item)) {
      return list.filter((i) => i !== item);
    }
    return [...list, item];
  }

  function handleCategoryChange(slug) {
    updateParams({
      category: toggleItem(selectedCategories, slug),
      page: "",
    });
  }

  function handleBrandChange(brand) {
    updateParams({
      brand: toggleItem(selectedBrands, brand),
      page: "",
    });
  }

  function handlePriceApply(min, max) {
    updateParams({ min: min, max: max, page: "" });
  }

  function handlePageChange(newPage) {
    updateParams({ page: String(newPage) });
    window.scrollTo(0, 0);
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
  if (
    query !== "" &&
    !product.title.toLowerCase().includes(query.toLowerCase())
  ) {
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
        minPrice={minPrice}
        maxPrice={maxPrice}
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
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

export default ProductListPage;