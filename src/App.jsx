import React, { useState } from "react";
import Navbar from "./components/Navbar";
import CategoryFilter from "./components/CategoryFilter";
import FullWidthHorizontalScroll from "./components/FullWidthHorizontalScroll";
import ProductListing from "./components/ProductListing";
import "./App.css";

export default function App() {
  // Mock categories and products
  const categories = ["All", "Mens", "Womens", "Kids", "Electronics", "Kitchen"];
  const allProducts = Array.from({ length: 12 }, (_, i) => {
    const cat = categories[(i % (categories.length - 1)) + 1]; // skip "All"
    return {
      id: i + 1,
      title: `Product ${i + 1}`,
      category: cat,
      price: 499 + i * 50,
      image: `https://picsum.photos/400/300?random=${i + 1}`,
    };
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="app">
      {/* Navbar */}
      <Navbar />

      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Full-width Horizontal Scroll */}
      <FullWidthHorizontalScroll products={allProducts} />

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <h1>SHOPPING</h1>
        </section>

        {/* Product Listing */}
        <section className="product-grid">
          {filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.title} className="product-image" />
              <h3>{p.title}</h3>
              <span>₹{p.price}</span>
              <button className="add-to-cart-btn">Add to Cart</button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
