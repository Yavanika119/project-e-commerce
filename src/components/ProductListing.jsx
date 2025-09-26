import React, { useState, useEffect } from "react";

export default function ProductListing() {
  // Mock data: 50 products
  const allProducts = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    title: `Product ${i + 1}`,
    price: 499 + i * 50,
    image: `https://picsum.photos/200/200?random=${i + 1}`,
  }));

  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);

  // Load more products when scrolling near bottom
  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 200
    ) {
      setVisibleCount((prev) => Math.min(prev + 6, allProducts.length));
    }
  };

  useEffect(() => {
    setProducts(allProducts.slice(0, visibleCount));
  }, [visibleCount]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.title} className="product-image" />
          <h3>{product.title}</h3>
          <p className="price">₹{product.price}</p>
          <button className="add-cart-btn">Add to Cart</button>
        </div>
      ))}
    </section>
  );
}
