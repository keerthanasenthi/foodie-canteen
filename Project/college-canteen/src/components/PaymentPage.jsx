import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, totalCost } = location.state || {};
  const userId = localStorage.getItem("userId");

  const handlePayment = async () => {
    if (!cartItems || Object.keys(cartItems).length === 0) {
      alert("No items to pay for.");
      navigate("/user");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          items: cartItems,
          total: totalCost,
        }),
      });

      if (res.ok) {
        alert("Payment Successful! Redirecting to Home...");
        navigate("/"); // ✅ Redirect to Home
      } else {
        alert("Payment failed. Please try again.");
      }
    } catch (err) {
      console.error("Payment error:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="payment-page">
      <h2>Scan & Pay</h2>
      <h3>Total Amount: ${totalCost}</h3>

      <div className="qr-container">
        <img
          src="https://api.qrserver.com/v1/create-qr-code/?data=upi://pay?pa=yourupi@bank&pn=CanteenPayment&am=10&cu=INR&size=200x200"
          alt="QR Code"
          className="qr-code"
        />
        <p>Scan the QR code above to pay</p>
      </div>

      <button onClick={handlePayment}>Confirm Payment</button>
      <button onClick={() => navigate("/user")}>Cancel</button>
    </div>
  );
};

export default PaymentPage;
