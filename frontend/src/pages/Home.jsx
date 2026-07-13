import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";
import { getAllProducts, getCategories } from "../api/products";

const LIMIT = 20;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getAllProducts(LIMIT, skip, activeCategory)
      .then((res) => {
        setProducts(res.data.products);
        setTotal(res.data.total);
      })
      .catch(() => toast.error("Failed to load products"))
      .finally(() => setLoading(false));
  }, [skip, activeCategory]);

  const totalPages = Math.ceil(total / LIMIT);
  const currentPage = Math.floor(skip / LIMIT) + 1;

  return (
    <div className="page container">
      <div className="page-header">
        <h1 className="page-title">All Products</h1>
      </div>

      <div className="category-bar">
        <button
          className={`chip ${activeCategory === "" ? "active" : ""}`}
          onClick={() => {
            setActiveCategory("");
            setSkip(0);
          }}
        >
          All
        </button>
        {categories.map((cat) => {
          const slug = typeof cat === "string" ? cat : cat.slug;
          const label = typeof cat === "string" ? cat : cat.name;
          return (
            <button
              key={slug}
              className={`chip ${activeCategory === slug ? "active" : ""}`}
              onClick={() => {
                setActiveCategory(slug);
                setSkip(0);
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">📦</div>
          <p>No products found.</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-outline"
                disabled={skip === 0}
                onClick={() => setSkip((s) => Math.max(0, s - LIMIT))}
              >
                Prev
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="btn btn-outline"
                disabled={currentPage >= totalPages}
                onClick={() => setSkip((s) => s + LIMIT)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
