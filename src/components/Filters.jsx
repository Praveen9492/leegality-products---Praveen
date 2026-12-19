import { useState } from "react";

function Filters({
  categories,
  selectedCategories,
  onCategoryChange,
  brands,
  selectedBrands,
  onBrandChange,
  minPrice,
  maxPrice,
  onPriceApply,
}) {
  const [minInput, setMinInput] = useState(minPrice);
  const [maxInput, setMaxInput] = useState(maxPrice);

  return (
    <div className="filters">
      <h3>Categories</h3>
      {categories.map((category) => (
        <label key={category.slug} className="filter-item">
          <input
            type="checkbox"
            checked={selectedCategories.includes(category.slug)}
            onChange={() => onCategoryChange(category.slug)}
          />
          {category.name}
        </label>
      ))}

      <h3>Price Range</h3>
      <div className="price-inputs">
        <input
          type="number"
          placeholder="Min"
          value={minInput}
          onChange={(e) => setMinInput(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max"
          value={maxInput}
          onChange={(e) => setMaxInput(e.target.value)}
        />
      </div>
      <button
        className="apply-btn"
        onClick={() => onPriceApply(minInput, maxInput)}
      >
        Apply
      </button>

      <h3>Brands</h3>
      {brands.map((brand) => (
        <label key={brand} className="filter-item">
          <input
            type="checkbox"
            checked={selectedBrands.includes(brand)}
            onChange={() => onBrandChange(brand)}
          />
          {brand}
        </label>
      ))}
    </div>
  );
}

export default Filters;