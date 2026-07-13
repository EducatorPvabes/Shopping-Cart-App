import { Link } from "react-router-dom";
import { FiStar, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const discountedPrice =
    product.price - (product.price * (product.discountPercentage || 0)) / 100;

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img
          className="product-thumb"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <div className="product-title">{product.title}</div>
        </Link>
        <div className="product-rating">
          <FiStar style={{ verticalAlign: "-2px" }} /> {product.rating} / 5
        </div>
        <div className="product-price-row">
          <span className="price">${discountedPrice.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className="price-strike">${product.price.toFixed(2)}</span>
          )}
        </div>
        {product.discountPercentage > 0 && (
          <span className="discount-tag">
            {product.discountPercentage.toFixed(0)}% OFF
          </span>
        )}
        <button
          className="btn btn-primary add-to-cart-btn"
          onClick={() => addItem(product.id, 1)}
        >
          <FiShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
}
