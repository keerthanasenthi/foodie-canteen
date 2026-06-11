const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/foodOrderDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ======================
// SCHEMAS
// ======================

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});

const menuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  rating: Number,
  description: String,
});

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  items: Object,
  total: Number,
  date: String,
});

// ======================
// MODELS
// ======================

const User = mongoose.model("User", userSchema);
const MenuItem = mongoose.model("MenuItem", menuItemSchema);
const Order = mongoose.model("Order", orderSchema);

// ======================
// REGISTER
// ======================

app.post("/api/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({
      username,
    });

    if (existingUser) {
      return res
        .status(400)
        .json({
          message: "User already exists",
        });
    }

    const newUser = new User({
      username,
      password,
      role: "user",
    });

    await newUser.save();

    res.json({
      message: "Registration successful",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// LOGIN
// ======================

app.post("/api/login", async (req, res) => {
  try {
    const { username, password } =
      req.body;

    const user = await User.findOne({
      username,
      password,
    });

    if (!user) {
      return res
        .status(401)
        .json({
          message:
            "Invalid credentials",
        });
    }

    res.json({
      message: "Login successful",
      role: user.role,
      userId: user._id,
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// GET MENU
// ======================

app.get("/api/menu", async (req, res) => {
  try {
    const items =
      await MenuItem.find();

    res.json(items);
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// ADD MENU ITEM
// ======================

app.post("/api/menu", async (req, res) => {
  try {
    const {
      name,
      price,
      image,
      rating,
      description,
    } = req.body;

    const newItem = new MenuItem({
      name,
      price,
      image,
      rating,
      description,
    });

    await newItem.save();

    res.json({
      message:
        "Item added successfully",
      item: newItem,
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// UPDATE MENU ITEM
// ======================

app.put("/api/menu/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      price,
      image,
      rating,
      description,
    } = req.body;

    const updatedItem =
      await MenuItem.findByIdAndUpdate(
        id,
        {
          name,
          price,
          image,
          rating,
          description,
        },
        { new: true }
      );

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// DELETE MENU ITEM
// ======================

app.delete(
  "/api/menu/:id",
  async (req, res) => {
    try {
      const { id } = req.params;

      await MenuItem.findByIdAndDelete(
        id
      );

      res.json({
        message:
          "Item deleted successfully",
      });
    } catch (error) {
      res.status(500).json(error);
    }
  }
);

// ======================
// PLACE ORDER
// ======================

app.post("/api/orders", async (req, res) => {
  try {
    const {
      userId,
      items,
      total,
    } = req.body;

    const order = new Order({
      userId,
      items,
      total,
      date:
        new Date().toLocaleString(),
    });

    await order.save();

    res.json({
      message:
        "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// GET ORDERS
// ======================

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate(
        "userId",
        "username"
      );

    res.json(orders);
  } catch (error) {
    res.status(500).json(error);
  }
});

// ======================
// SERVER
// ======================

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});