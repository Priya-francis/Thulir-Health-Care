import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import axios from "axios";

function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, getTotalAmount, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cart.length === 0) {
      Swal.fire("Cart Empty", "Please add items to checkout", "info");
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const totalAmount = getTotalAmount();

      await axios.post("https://thulir-backend-1.onrender.com/orders/create", {
        userId: user.id,
        items: cart.map((item) => ({
          productId: item.productId._id,
          quantity: item.quantity,
        })),
        totalAmount,
      });

      Swal.fire({
        title: "Order Confirmed",
        text: "Your order has been confirmed successfully!",
        icon: "success",
        confirmButtonText: "OK",
      }).then((result) => {
        if (result.isConfirmed) {
          clearCart();
          navigate("/orders");
        }
      });
    } catch (err) {
      console.error("Checkout error:", err);
      Swal.fire("Error", "Something went wrong with checkout", "error");
    }
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cart
              .filter((item) => item.productId)
              .map((item) => (
                <div className="cart-item" key={item.productId._id}>
                  <img
                    src={`https://thulir-backend-1.onrender.com${item.productId.image || ""}`}
                    alt={item.productId.name || "Product"}
                  />
                  <div className="cart-info">
                    <h2>{item.productId.name || "Product Name"}</h2>
                    <p>Price: ₹{item.productId.price || 0}</p>
                    
                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(item.productId._id)}>➖</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.productId._id)}>➕</button>
                    </div>

                    <p>Subtotal: ₹{(item.productId.price || 0) * (item.quantity || 0)}</p>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.productId._id)}
                  >
                    ❌
                  </button>
                </div>
              ))}
          </div>

          <div className="cart-summary">
            <h2 className="total">Total: ₹{getTotalAmount()}</h2>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
