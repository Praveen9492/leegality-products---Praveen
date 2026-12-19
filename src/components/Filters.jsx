function Filters({ categories, selectedCategories, onCategoryChange }) {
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
    </div>
  );
}

export default Filters;