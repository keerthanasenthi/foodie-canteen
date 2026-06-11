// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import LoginSignupPage from "./components/LoginSignupPage";
import UserOrderPage from "./components/UserOrderPage";
import AdminViewPage from "./components/AdminViewPage";
import PaymentPage from "./components/PaymentPage"; // New import
import "./index.css";

function App() {
  const [userType, setUserType] = useState(null); // 'user' or 'admin'

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/login"
          element={<LoginSignupPage setUserType={setUserType} />}
        />
        <Route path="/user" element={<UserOrderPage />} />
        <Route path="/admin" element={<AdminViewPage />} />
        <Route path="/payment" element={<PaymentPage />} /> {/* New Route */}
      </Routes>
    </Router>
  );
}

export default App;
