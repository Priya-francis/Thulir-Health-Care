import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.post("https://thulir-backend-1.onrender.com/orders/get", {
          userId: user.id,
        });
        console.log("Orders API response:", res.data.orders);
        setOrders(res.data.orders || res.data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <p className="orders-empty">
        Please login to view your order summary.
      </p>
    );
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">My Orders</h1>

      {orders.length === 0 ? (
        <p className="orders-empty">No orders found. Start shopping now!</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-header">
                <h2>Order #{order._id.slice(-6)}</h2>
                <p className="order-date">
                  {new Date(order.createdAt).toLocaleDateString()}{" "}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>

              <div className="order-items">
                {order.items.map((item, id) => (
                  <div className="order-item" key={id}>
                    <img
                      src={`https://thulir-backend-1.onrender.com${item.productId?.image}`}
                      alt={item.productId?.name}
                    />
                    <div>
                      <p className="item-name">{item.productId?.name}</p>
                      <p>Qty: {item.quantity}</p>
                      <p>Price: ₹{item.productId?.price}</p>
                      <p>
                        Subtotal: ₹
                        {(item.productId?.price || 0) * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <h3>Total: ₹{order.totalAmount}</h3>
                <p className="status">Status: {order.status || "Confirmed"}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
