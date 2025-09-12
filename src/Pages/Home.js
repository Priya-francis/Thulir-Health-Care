import './Home.css'
import mainimg  from "../images/mainimg.jpg"
export default function Home() {
  return (
    <section className="main">
      
      <div
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(46,125,50,0.6), rgba(102,187,106,0.6)), url(${mainimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1>Welcome to Thulir Health Care</h1>
        <p>
          Authentic Siddha treatments for holistic health, balance, and inner
          peace. Rooted in ancient wisdom, designed for modern living.
        </p>
      </div>

      </section>
  );
}

