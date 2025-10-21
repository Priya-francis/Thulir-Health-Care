import { useState, useEffect } from "react";
export default function Carousel({ items }) {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % items.length);


  const visibleItems = isMobile
    ? [items[index]]
    : [
        items[index],
        items[(index + 1) % items.length],
        items[(index + 2) % items.length],
      ];

  return (
    <div className="carousel-container">
      <button onClick={prevSlide} className="carousel-btn">❮</button>
      <div className="carousel-cards">
        {visibleItems.map((item) => (
          <div key={item._id} className="carousel-card">
            <img src={`https://thulir-backend-1.onrender.com/${item.image}`} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
      <button onClick={nextSlide} className="carousel-btn">❯</button>
    </div>
  );
}
