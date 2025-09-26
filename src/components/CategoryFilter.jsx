import React, { useState } from "react";
import { Menu } from "lucide-react";

export default function CategoryFilter() {
  const [open, setOpen] = useState(false);

  return (
    <div className="category-bar">
      {/* All button with hamburger */}
      <div className="all-btn-wrapper">
        <button
          className="all-btn"
          onClick={() => setOpen(!open)}
        >
          <Menu size={18} />
          <span>All</span>
        </button>

        {/* Dropdown menu */}
        {open && (
          <div className="dropdown">
            <a href="#">Mens</a>
            <a href="#">Womens</a>
            <a href="#">Kids</a>
            <a href="#">Electronics</a>
            <a href="#">Kitchen</a>
            <a href="#">Today's Deals</a>
          </div>
        )}
      </div>

      {/* Regular horizontal buttons */}
      <button>Mens</button>
      <button>Womens</button>
      <button>Kids</button>
      <button>Electronics</button>
      <button>Kitchen</button>
      <button>Today's Deals</button>
    </div>
  );
}
