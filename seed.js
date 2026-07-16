const dotenv = require("dotenv");
const connectDB = require("./database/connect");
const Product = require("./models/product.model");

dotenv.config();

const products = [
  {
    name: "Laptop",
    price: 25000,
    description: "Dell Core i7 Laptop",
    image: "laptop.jpg",
    category: "Electronics",
    stock: 10,
  },
  {
    name: "Mobile",
    price: 15000,
    description: "Samsung Galaxy",
    image: "mobile.jpg",
    category: "Electronics",
    stock: 20,
  },
  {
    name: "Headphone",
    price: 1200,
    description: "Wireless Headphone",
    image: "headphone.jpg",
    category: "Accessories",
    stock: 30,
  },
];

const seedDB = async () => {
  try {
    await connectDB();

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Database Seeded Successfully");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedDB();