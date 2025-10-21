import "./Product.css";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

export default function Products() {
  const { addToCart, cart } = useContext(CartContext);
  const [productsData, setProductsData] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")); // check logged-in user

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://thulir-backend-1.onrender.com/product/getall");
        setProductsData(res.data.Doc || res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  const isInCart = (id) =>
    cart.some((item) => item.productId?._id === id);

  const handleAddToCart = (product) => {
    if (!user) {
      Swal.fire({
        title: "Please Login",
        text: "You need to login or signup before adding items to cart.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Login",
        cancelButtonText: "Signup",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          navigate("/signup");
        }
      });
      return;
    }
    addToCart(product);
  };

  return (
    <section className="products-section">
      <h1 className="title">Our Products</h1>
      <div className="products-grid">
        {productsData.length > 0 ? (
          productsData.map((product) => (
            <div className="card" key={product._id}>
              <img
                src={`https://thulir-backend-1.onrender.com${product.image}`}
                alt={product.name}
                onClick={() => navigate()}
                style={{ cursor: "pointer" }}
              />
              <h2
                onClick={() => navigate()}
                style={{ cursor: "pointer" }}
              >
                {product.name}
              </h2>
              <p className="desc">{product.desc}</p>
              <div className="align">
                <p className="price">₹{product.price}</p>
                <button
                  className={`add-btn ${
                    isInCart(product._id) ? "added" : ""
                  }`}
                  onClick={() => handleAddToCart(product)}
                >
                  {isInCart(product._id) ? "Added" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </section>
  );
}
