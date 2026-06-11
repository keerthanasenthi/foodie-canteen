import React from "react";

const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="about-content">

        <div className="about-hero">
          <h1>🍴 FOODIE</h1>
          <p>
            Your one-stop destination for delicious meals,
            quick ordering, and a hassle-free dining experience.
          </p>
        </div>

        <div className="about-grid">

          <div className="about-card">
            <h2>🌟 Our Mission</h2>
            <p>
              To provide fresh, affordable, and quality food
              while making ordering simple and convenient.
            </p>
          </div>

          <div className="about-card">
            <h2>🍕 What We Offer</h2>
            <ul>
              <li>Freshly prepared meals</li>
              <li>Veg & Non-Veg options</li>
              <li>Fast online ordering</li>
              <li>Affordable prices</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>🥗 Popular Foods</h2>
            <ul>
              <li>Chicken Biryani</li>
              <li>Tandoori Chicken</li>
              <li>Chicken Maggi</li>
              <li>Pasta & Noodles</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>🕒 Opening Hours</h2>
            <p>Monday - Friday : 8 AM - 6 PM</p>
            <p>Saturday : 9 AM - 4 PM</p>
            <p>Sunday : Closed</p>
          </div>

          <div className="about-card">
            <h2>📍 Location</h2>
            <p>
              Main Canteen Block,
              College Campus
            </p>
          </div>

          <div className="about-card">
            <h2>💖 Why Choose Us?</h2>
            <p>
              Fresh food, quick service, hygienic preparation,
              and a modern online ordering experience.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutPage;