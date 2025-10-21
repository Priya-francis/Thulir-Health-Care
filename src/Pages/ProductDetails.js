import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import axios from "axios";
import "./Product.css";

export default function ProductDetails() {
  const { addToCart, cart } = useContext(CartContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://thulir-backend-1.onrender.com/product/get/${id}`);
        
        setProduct(res.data.Doc[0]);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };

    fetchProduct();
  }, [id]);

  const isInCart = (productId) =>
    cart.some((item) => item.productId?._id === productId);

  if (!product) {
    return <h2>Loading product...</h2>;
  }

  return (
    <div className="product-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="product-details">
        <img
          src={`https://thulir-backend-1.onrender.com${product.image}`}
          alt={product.name}
          className="product-img"
        />
        <div className="details-info">
          <h1>{product.name}</h1>
          <p className="price">₹{product.price}</p>
          <p className="desc">{product.desc}</p>
          <p className="rating">Rating: ⭐ {product.rating || "N/A"}</p>
          <button
            className={`add-btn ${isInCart(product._id) ? "added" : ""}`}
            onClick={() => addToCart(product)}
          >
            {isInCart(product._id) ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
