const express = require("express");
const axios = require("axios");
const cartStore = require("../data/cartStore");

const router = express.Router();
const BASE_URL = "https://dummyjson.com/products";

// GET /api/cart -> show cart items
router.get("/", (req, res) => {
  res.json({ success: true, cart: cartStore.getCart() });
});

// GET /api/cart/summary -> total items, subtotal, discount, grand total
router.get("/summary", (req, res) => {
  res.json({ success: true, summary: cartStore.getSummary() });
});

// POST /api/cart -> add item to cart { productId, quantity }
router.post("/", async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res
        .status(400)
        .json({ success: false, message: "productId is required" });
    }
    if (quantity <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "quantity must be greater than 0" });
    }

    // Fetch fresh product details from dummyjson so price/title/thumbnail are accurate
    const { data: product } = await axios.get(`${BASE_URL}/${productId}`);
    const item = cartStore.addItem(product, Number(quantity));

    res.status(201).json({ success: true, item, cart: cartStore.getCart() });
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    next(err);
  }
});

// PUT /api/cart/:productId -> update quantity { quantity }
router.put("/:productId", (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  if (quantity === undefined) {
    return res
      .status(400)
      .json({ success: false, message: "quantity is required" });
  }

  const result = cartStore.updateQuantity(Number(productId), Number(quantity));

  if (!result) {
    return res
      .status(404)
      .json({ success: false, message: "Item not found in cart" });
  }

  res.json({ success: true, cart: cartStore.getCart() });
});

// DELETE /api/cart/:productId -> remove single item from cart
router.delete("/:productId", (req, res) => {
  const { productId } = req.params;
  const deleted = cartStore.deleteItem(Number(productId));

  if (!deleted) {
    return res
      .status(404)
      .json({ success: false, message: "Item not found in cart" });
  }

  res.json({ success: true, cart: cartStore.getCart() });
});

// DELETE /api/cart -> clear entire cart
router.delete("/", (req, res) => {
  cartStore.clearCart();
  res.json({ success: true, cart: [] });
});

module.exports = router;
