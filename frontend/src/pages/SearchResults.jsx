import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";
import { searchProducts } from "../api/products";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    searchProducts(q)
      .then((res) => setProducts(res.data.products))
      .catch(() => toast.error("Search failed"))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="page container">
      <div className="page-header">
        <h1 className="page-title">
          Search results for "{q}" ({products.length})
        </h1>
      </div>

      {loading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🔍</div>
          <p>No products matched your search.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
