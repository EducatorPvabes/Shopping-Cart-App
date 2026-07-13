import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import Spinner from "../components/Spinner";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, summary, loading, updateQuantity, removeItem, emptyCart } =
    useCart();

  if (loading && cart.length === 0) return <Spinner />;

  if (cart.length === 0) {
    return (
      <div className="page container">
        <div className="empty-state">
          <div className="emoji">🛒</div>
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 12 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="page-header">
        <h1 className="page-title">Your Cart</h1>
        <button className="btn btn-danger" onClick={emptyCart}>
          <FiTrash2 /> Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => {
            const discounted =
              item.price - (item.price * (item.discountPercentage || 0)) / 100;
            return (
              <div className="cart-item" key={item.productId}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">
                    ${discounted.toFixed(2)} each
                  </div>
                </div>
                <div className="cart-item-actions">
                  <button
                    className="qty-btn"
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity - 1)
                    }
                  >
                    <FiMinus />
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity + 1)
                    }
                  >
                    <FiPlus />
                  </button>
                </div>
                <div className="cart-item-line-total">
                  ${(discounted * item.quantity).toFixed(2)}
                </div>
                <button
                  className="icon-btn"
                  title="Remove item"
                  onClick={() => removeItem(item.productId)}
                >
                  <FiTrash2 />
                </button>
              </div>
            );
          })}
        </div>

        <div className="summary-card">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items ({summary.totalItems})</span>
            <span>${summary.subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span>-${summary.totalDiscount.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${summary.grandTotal.toFixed(2)}</span>
          </div>
          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: 16 }}
            onClick={() => alert("Checkout not implemented in this demo 🙂")}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
