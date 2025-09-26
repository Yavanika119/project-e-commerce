import { ShoppingCart, Search } from "lucide-react";
import "../App.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo-container">
          <img
            src="/assets/ecommercelogo/shopping-online.jpg"
            alt="Logo"
            className="logo"
          />
        </div>

        {/* Search */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
          />
          <button className="search-btn">
            <Search size={16} />
          </button>
        </div>

        {/* Cart */}
        <div className="icons-container">
          <button className="cart-btn">
            <ShoppingCart size={20} />
            <span className="cart-badge">3</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
