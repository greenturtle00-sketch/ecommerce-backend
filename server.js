const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./database/connect");

const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

// Routes
app.use("/products", productRoutes);
app.use("/carts", cartRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});