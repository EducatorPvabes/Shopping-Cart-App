// Simple in-memory cart store.
// No database used — data resets whenever the server restarts.
// Structure: { [productId]: { productId, title, price, thumbnail, quantity, discountPercentage } }

let cart = {};

function getCart() {
  return Object.values(cart);
}

function addItem(product, quantity = 1) {
  const id = product.id;
  if (cart[id]) {
    cart[id].quantity += quantity;
  } else {
    cart[id] = {
      productId: id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      discountPercentage: product.discountPercentage || 0,
      quantity,
    };
  }
  return cart[id];
}

function updateQuantity(productId, quantity) {
  if (!cart[productId]) return null;
  if (quantity <= 0) {
    delete cart[productId];
    return { deleted: true };
  }
  cart[productId].quantity = quantity;
  return cart[productId];
}

function deleteItem(productId) {
  if (!cart[productId]) return false;
  delete cart[productId];
  return true;
}

function clearCart() {
  cart = {};
  return true;
}

function getSummary() {
  const items = Object.values(cart);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalUniqueItems = items.length;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalDiscount = items.reduce((sum, item) => {
    const discountAmount =
      (item.price * item.quantity * (item.discountPercentage || 0)) / 100;
    return sum + discountAmount;
  }, 0);

  const grandTotal = subtotal - totalDiscount;

  return {
    totalItems,
    totalUniqueItems,
    subtotal: Number(subtotal.toFixed(2)),
    totalDiscount: Number(totalDiscount.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
  };
}

module.exports = {
  getCart,
  addItem,
  updateQuantity,
  deleteItem,
  clearCart,
  getSummary,
};
