import client from "./client";

export const getCart = () => client.get("/cart");

export const getCartSummary = () => client.get("/cart/summary");

export const addToCart = (productId, quantity = 1) =>
  client.post("/cart", { productId, quantity });

export const updateCartQuantity = (productId, quantity) =>
  client.put(`/cart/${productId}`, { quantity });

export const deleteCartItem = (productId) =>
  client.delete(`/cart/${productId}`);

export const clearCart = () => client.delete("/cart");
