const Cart = require("../models/cart.model");

const createCart = async () => {
  return await Cart.create({ items: [] });
};

const getAllCarts = async () => {
  return await Cart.find().populate("items.product");
};

const getCartById = async (id) => {
  return await Cart.findById(id).populate("items.product");
};

const addItemToCart = async (cartId, productId, quantity) => {
  const cart = await Cart.findById(cartId);

  if (!cart) {
    throw new Error("Cart not found");
  }

  cart.items.push({
    product: productId,
    quantity,
  });

  await cart.save();

  return await Cart.findById(cartId).populate("items.product");
};

module.exports = {
  createCart,
  getAllCarts,
  getCartById,
  addItemToCart,
};