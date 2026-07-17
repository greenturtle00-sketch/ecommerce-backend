const cartService = require("../services/cart.service");

const createCart = async (req, res, next) => {
  try {
    const cart = await cartService.createCart();
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
};

const getAllCarts = async (req, res, next) => {
  try {
    const carts = await cartService.getAllCarts();
    res.status(200).json(carts);
  } catch (error) {
    next(error);
  }
};

const getCartById = async (req, res, next) => {
  try {
    const cart = await cartService.getCartById(req.params.id);

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const addItemToCart = async (req, res, next) => {
  try {
    const { product, quantity } = req.body;

    const cart = await cartService.addItemToCart(
      req.params.id,
      product,
      quantity
    );

    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCart,
  getAllCarts,
  getCartById,
  addItemToCart,
};