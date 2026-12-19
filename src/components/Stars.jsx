function Stars({ rating }) {
  const full = Math.round(rating);
  const stars = "★".repeat(full) + "☆".repeat(5 - full);

  return (
    <span>
      <span className="stars">{stars}</span>{" "}
      <span className="rating-number">({rating})</span>
    </span>
  );
}

export default Stars;