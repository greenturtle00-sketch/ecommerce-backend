const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cart.controller");

router.post("/", cartController.createCart);

router.get("/", cartController.getAllCarts);

router.get("/:id", cartController.getCartById);

router.post("/:id/items", cartController.addItemToCart);

module.exports = router;