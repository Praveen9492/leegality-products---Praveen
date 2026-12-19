import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [text, setText] = useState(urlQuery);

  // keep the input in sync with the URL (for example after pressing Back)
  useEffect(() => {
    setText(urlQuery);
  }, [urlQuery]);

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
    <header className="header">
      <Link to="/" className="logo">Shop</Link>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search products..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </form>
    </header>
  );
}

export default Header;