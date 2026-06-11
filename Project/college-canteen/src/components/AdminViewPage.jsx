import React, { useEffect, useState } from "react";

const AdminViewPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    rating: "",
  });

  const fetchMenu = async () => {
    const res = await fetch("http://localhost:5000/api/menu");
    const data = await res.json();
    setMenuItems(data);
  };

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5000/api/orders");
    const data = await res.json();
    setOrderHistory(data);
  };

  useEffect(() => {
    fetchMenu();
    fetchOrders();
  }, []);

  const handleInputChange = (e) => {
    setNewItem({
      ...newItem,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = async () => {
    await fetch("http://localhost:5000/api/menu", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...newItem,
        price: Number(newItem.price),
        rating: Number(newItem.rating),
      }),
    });

    setNewItem({
      name: "",
      price: "",
      image: "",
      description: "",
      rating: "",
    });

    fetchMenu();
  };

  const deleteItem = async (id) => {
    await fetch(`http://localhost:5000/api/menu/${id}`, {
      method: "DELETE",
    });

    fetchMenu();
  };

  return (
    <div className="admin-page">
      <h1>🍴 Admin Dashboard</h1>

      <div className="add-food-form">
        <h2>Add New Food</h2>

        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={newItem.name}
          onChange={handleInputChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={newItem.price}
          onChange={handleInputChange}
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={newItem.rating}
          onChange={handleInputChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={newItem.image}
          onChange={handleInputChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={newItem.description}
          onChange={handleInputChange}
        />

        <button onClick={addItem}>
          Add Food
        </button>
      </div>

      <h2>Available Foods</h2>

      <div className="admin-food-grid">
        {menuItems.map((item) => (
          <div className="admin-food-card" key={item._id}>
            <img
              src={item.image}
              alt={item.name}
              className="admin-food-image"
            />

            <div className="admin-food-content">
              <h3>{item.name}</h3>

              <span className="admin-rating">
                ⭐ {item.rating}
              </span>

              <p>{item.description}</p>

              <h4>₹{item.price}</h4>

              <button
                className="delete-btn"
                onClick={() => deleteItem(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2>Order History</h2>

      <div className="orders-grid">
        {orderHistory.map((order) => (
          <div className="order-card" key={order._id}>
            <h4>Order #{order._id.slice(-6)}</h4>

            <p>
              {new Date(order.date).toLocaleString()}
            </p>

            <h3>₹{order.total}</h3>

            {Object.values(order.items).map(
              (item, index) => (
                <div key={index}>
                  {item.name} × {item.quantity}
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminViewPage;