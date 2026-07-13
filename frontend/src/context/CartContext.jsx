import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import * as cartApi from "../api/cart";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({
    totalItems: 0,
    totalUniqueItems: 0,
    subtotal: 0,
    totalDiscount: 0,
    grandTotal: 0,
  });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      setLoading(true);
      const [cartRes, summaryRes] = await Promise.all([
        cartApi.getCart(),
        cartApi.getCartSummary(),
      ]);
      setCart(cartRes.data.cart);
      setSummary(summaryRes.data.summary);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (productId, quantity = 1) => {
    try {
      await cartApi.addToCart(productId, quantity);
      await refreshCart();
      toast.success("Added to cart 🛒");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add item");
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await cartApi.updateCartQuantity(productId, quantity);
      await refreshCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update quantity");
    }
  };

  const removeItem = async (productId) => {
    try {
      await cartApi.deleteCartItem(productId);
      await refreshCart();
      toast.info("Item removed from cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove item");
    }
  };

  const emptyCart = async () => {
    try {
      await cartApi.clearCart();
      await refreshCart();
      toast.info("Cart cleared");
    } catch (err) {
      toast.error("Failed to clear cart");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        summary,
        loading,
        addItem,
        updateQuantity,
        removeItem,
        emptyCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
