import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UserOrderPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [totalCost, setTotalCost] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/menu");
        const data = await res.json();
        setMenuItems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const addToCart = (item) => {
    const updatedCart = { ...cartItems };

    if (updatedCart[item._id]) {
      updatedCart[item._id].quantity += 1;
    } else {
      updatedCart[item._id] = {
        id: item._id,
        name: item.name,
        price: item.price,
        quantity: 1,
      };
    }

    setCartItems(updatedCart);
    calculateTotal(updatedCart);
  };

  const removeFromCart = (item) => {
    const updatedCart = { ...cartItems };

    if (updatedCart[item.id]) {
      updatedCart[item.id].quantity -= 1;

      if (updatedCart[item.id].quantity === 0) {
        delete updatedCart[item.id];
      }
    }

    setCartItems(updatedCart);
    calculateTotal(updatedCart);
  };

  const calculateTotal = (cart) => {
    const total = Object.values(cart).reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    setTotalCost(total.toFixed(2));
  };

  const checkout = () => {
    if (Object.keys(cartItems).length === 0) {
      alert("Cart is empty!");
      return;
    }

    navigate("/payment", {
      state: {
        cartItems,
        totalCost,
      },
    });
  };

  return (
    <div className="user-order-page">
      <h1>🍴 Food Menu</h1>

      {isLoading ? (
        <p>Loading menu...</p>
      ) : (
        <div className="food-container">
          {menuItems.map((item) => (
            <div className="food-card" key={item._id}>
              <img
                src={
                  item.image ||
                  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
                }
                alt={item.name}
                className="food-image"
              />

              <div className="food-content">
                <h3>{item.name}</h3>

                <div className="food-rating">
                  ⭐ {item.rating || 4.5}
                </div>

                <p className="food-desc">
                  Fresh and delicious food prepared with quality ingredients.
                </p>

                <div className="food-footer">
                  <span className="price">
                    ₹{item.price}
                  </span>

                  <button
                    className="add-btn"
                    onClick={() => addToCart(item)}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-section">
        <h2>🛒 Your Cart</h2>

        {Object.keys(cartItems).length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-list">
              {Object.values(cartItems).map((item) => (
                <div className="cart-card" key={item.id}>
                  <h3>{item.name}</h3>

                  <p>Qty: {item.quantity}</p>

                  <p>
                    ₹
                    {(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="total-section">
              <h2>Total: ₹{totalCost}</h2>

              <button
                className="checkout-button"
                onClick={checkout}
              >
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserOrderPage;