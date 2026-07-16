const Cart = require("../models/cart.model");

const createCart = async (data) => {
  return await Cart.create(data);
};

const getAllCarts = async () => {
  return await Cart.find().populate("product");
};

const getCartById = async (id) => {
  return await Cart.findById(id).populate("product");
};

const updateCart = async (id, data) => {
  return await Cart.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const deleteCart = async (id) => {
  return await Cart.findByIdAndDelete(id);
};

module.exports = {
  createCart,
  getAllCarts,
  getCartById,
  updateCart,
  deleteCart,
};