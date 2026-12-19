import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

function SearchBox({ urlQuery }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [text, setText] = useState(urlQuery);

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    if (text.trim()) {
      params.set("q", text.trim());
    } else {
      params.delete("q");
    }
    navigate("/?" + params.toString());
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search products..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
}

function Header() {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  return (
    <header className="header">
      <Link to="/" className="header-icon" title="Home">☰</Link>

      <SearchBox key={urlQuery} urlQuery={urlQuery} />

      <div className="header-right">
        <span className="header-icon">🛒</span>
        <span className="header-icon">👤</span>
      </div>
    </header>
  );
}

export default Header;