import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../Pages/CartContext";
import logo from "../images/logo1.jpg";
import "../Navbar.css";
import ProfileDropdown from "../Pages/ProfileDropdown";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useContext(CartContext);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      
      <div className="nav-left">
        <img src={logo} alt="Logo" className="nav-logo-img" />
        <h3 className="nav-logo-text">Thulir Health Care</h3>
      </div>

      
      <div className="hamburger" onClick={toggleMenu}>
        {isOpen ? "✖" : "☰"}
      </div>

      
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link className={location.pathname === "#/" ? "active" : ""} to="/">Home</Link></li>
        <li><Link className={location.pathname === "#/about" ? "active" : ""} to="/about">About Us</Link></li>
        <li><Link className={location.pathname === "#/services" ? "active" : ""} to="/services">Services</Link></li>
        <li><Link className={location.pathname === "#/products" ? "active" : ""} to="/products">Products</Link></li>
        <li><Link className={location.pathname === "#/testimonials" ? "active" : ""} to="/testimonials">Testimonials</Link></li>
        <li><Link className={location.pathname === "#/contact" ? "active" : ""} to="/contact">Contact</Link></li>
        <li className="cart-link">
          <Link className={location.pathname === "#/cart" ? "active" : ""} to="/cart">
            Cart <span className="cart-badge">{cart.length}</span>
          </Link>
        </li>

        
        <li>
          {user ? (
            <ProfileDropdown user={user} />
          ) : (
            <Link className={location.pathname === "#/signup" ? "active" : ""} to="/login">Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}

