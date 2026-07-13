import client from "./client";

export const getAllProducts = (limit = 20, skip = 0, category = "") =>
  client.get("/products", { params: { limit, skip, category } });

export const getProductById = (id) => client.get(`/products/${id}`);

export const searchProducts = (q, limit = 20, skip = 0) =>
  client.get("/products/search", { params: { q, limit, skip } });

export const getCategories = () => client.get("/products/categories");
