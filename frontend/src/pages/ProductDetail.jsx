import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FiMinus, FiPlus, FiShoppingCart } from "react-icons/fi";
import Spinner from "../components/Spinner";
import { getProductById } from "../api/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then((res) => {
        setProduct(res.data.product);
        setActiveImg(0);
        setQty(1);
      })
      .catch(() => toast.error("Failed to load product"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!product) return null;

  const discountedPrice =
    product.price - (product.price * (product.discountPercentage || 0)) / 100;

  const stockStatus =
    product.stock === 0 ? "out" : product.stock < 10 ? "low" : "in";
  const stockLabel =
    product.stock === 0
      ? "Out of stock"
      : product.stock < 10
      ? `Only ${product.stock} left`
      : "In stock";

  return (
    <div className="page container">
      <div className="product-detail">
        <div className="detail-gallery">
          <img
            src={product.images?.[activeImg] || product.thumbnail}
            alt={product.title}
          />
          {product.images?.length > 1 && (
            <div className="detail-thumbs">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${product.title} ${i}`}
                  className={i === activeImg ? "active" : ""}
                  onClick={() => setActiveImg(i)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-meta">
            <span>⭐ {product.rating} / 5</span>
            <span>Brand: {product.brand || "Generic"}</span>
            <span className={`stock-badge stock-${stockStatus}`}>
              {stockLabel}
            </span>
          </div>

          <p style={{ color: "var(--color-text-muted)", lineHeight: 1.6 }}>
            {product.description}
          </p>

          <div className="detail-price-row">
            <span className="price">${discountedPrice.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className="price-strike">
                  ${product.price.toFixed(2)}
                </span>
                <span className="discount-tag">
                  {product.discountPercentage.toFixed(0)}% OFF
                </span>
              </>
            )}
          </div>

          <div className="qty-selector">
            <button
              className="qty-btn"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <FiMinus />
            </button>
            <span className="qty-value">{qty}</span>
            <button
              className="qty-btn"
              onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
            >
              <FiPlus />
            </button>
          </div>

          <button
            className="btn btn-primary"
            style={{ padding: "12px 22px" }}
            disabled={product.stock === 0}
            onClick={() => addItem(product.id, qty)}
          >
            <FiShoppingCart /> Add {qty} to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
