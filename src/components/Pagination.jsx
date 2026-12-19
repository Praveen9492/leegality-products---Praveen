function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // show at most 5 page numbers around the current page
  let first = Math.max(1, page - 2);
  let last = Math.min(totalPages, first + 4);
  first = Math.max(1, last - 4);

  const pages = [];
  for (let i = first; i <= last; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        ← Previous
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={p === page ? "active" : ""}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;