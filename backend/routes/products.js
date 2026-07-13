const express = require("express");
const axios = require("axios");

const router = express.Router();
const BASE_URL = "https://dummyjson.com/products";

// GET /api/products?limit=20&skip=0&category=
router.get("/", async (req, res, next) => {
  try {
    const { limit = 20, skip = 0, category } = req.query;
    let url = `${BASE_URL}?limit=${limit}&skip=${skip}`;

    if (category) {
      url = `${BASE_URL}/category/${category}?limit=${limit}&skip=${skip}`;
    }

    const { data } = await axios.get(url);
    res.json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/categories  (must be BEFORE /:id route)
router.get("/categories", async (req, res, next) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/categories`);
    res.json({ success: true, categories: data });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/search?q=phone
router.get("/search", async (req, res, next) => {
  try {
    const { q = "", limit = 20, skip = 0 } = req.query;
    const { data } = await axios.get(
      `${BASE_URL}/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    );
    res.json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { data } = await axios.get(`${BASE_URL}/${id}`);
    res.json({ success: true, product: data });
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    next(err);
  }
});

module.exports = router;
