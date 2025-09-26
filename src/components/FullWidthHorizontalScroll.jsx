import React, { useEffect, useRef, useState } from "react";

// Mock products
const products = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: ``,
  image: `https://picsum.photos/1200/600?random=${i + 1}`,
}));

export default function FullWidthHorizontalScroll() {
  const containerRef = useRef(null);
  const scrollPausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const speed = 0.2; // auto-scroll speed
    let animationFrameId;

    const scrollStep = () => {
      if (!scrollPausedRef.current) {
        container.scrollLeft += speed;

        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0; // loop back
        }

        // update active dot
        const cardWidth = container.children[0].offsetWidth;
        const index = Math.round(container.scrollLeft / cardWidth) % products.length;
        setActiveIndex(index);
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    };

    animationFrameId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const allProducts = [...products, ...products];

  const scrollToIndex = (index) => {
    const container = containerRef.current;
    if (!container) return;
    scrollPausedRef.current = true;

    const cardWidth = container.children[0].offsetWidth;
    container.scrollTo({ left: cardWidth * index, behavior: "smooth" });

    setActiveIndex(index);

    setTimeout(() => (scrollPausedRef.current = false), 3000);
  };

  const scrollLeft = () => {
    scrollToIndex((activeIndex - 1 + products.length) % products.length);
  };

  const scrollRight = () => {
    scrollToIndex((activeIndex + 1) % products.length);
  };

  return (
    <div
      className="scroll-wrapper"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Left button */}
      <button
        onClick={scrollLeft}
        style={btnStyle("left")}
      >
        &#60;
      </button>

      {/* Scroll container */}
      <div
        ref={containerRef}
        style={{
          display: "flex",
          overflow: "hidden",
          scrollBehavior: "smooth",
          width: "100%",
        }}
      >
        {allProducts.map((p, idx) => (
          <div
            key={idx}
            style={{
              flex: "0 0 100%",
              maxWidth: "100%",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        ))}
      </div>

      {/* Right button */}
      <button
        onClick={scrollRight}
        style={btnStyle("right")}
      >
        &#62;
      </button>

      {/* Navigation circles */}
      <div
        style={{
          position: "absolute",
          bottom: "15px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          background: "rgba(0,0,0,0.3)",
          padding: "8px 12px",
          borderRadius: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.5)", // shadow
        }}
      >
        {products.map((_, idx) => (
          <div
            key={idx}
            onClick={() => scrollToIndex(idx)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: idx === activeIndex ? "white" : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// Style for left/right buttons
const btnStyle = (side) => ({
  position: "absolute",
  top: "50%",
  [side]: "10px",
  transform: "translateY(-50%)",
  zIndex: 10,
  fontSize: "2rem",
  background: "rgba(0,0,0,0.5)",
  color: "white",
  border: "none",
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  cursor: "pointer",
});
