import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { summary } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate("/");
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Shop<span>Cart</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <FiSearch />
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <Link to="/cart" className="cart-link">
          <FiShoppingCart size={18} />
          Cart
          {summary.totalItems > 0 && (
            <span className="cart-badge">{summary.totalItems}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
