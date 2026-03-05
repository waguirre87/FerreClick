import { useState, useMemo, useEffect} from "react";
import ProductCard from "../components/ProductCard";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import useScrollTop from "../hooks/useScrollTop";

function Products({ products, addToCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
// ✅ debounce profesional
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
  const term = (debouncedSearch || "").toLowerCase();

  return (products || []).filter((product) =>
    product?.name?.toLowerCase().includes(term) ||
    product?.category?.toLowerCase().includes(term) ||
    product?.brand?.toLowerCase().includes(term) ||
    product?.shortDescription?.toLowerCase().includes(term) ||
    product?.longDescription?.toLowerCase().includes(term)
  );
}, [debouncedSearch, products]);

  return (
    <div className="products">
      <div className="products__header">
        <h1 className="products__title">Nuestros Productos 🔧</h1>

        <SearchBar
  search={searchTerm}
  setSearch={setSearchTerm}
  className="products__search"
/>
      </div>

      <ProductList
      products={filteredProducts}
      addToCart={addToCart}
    />
    </div>
    
  );
}
function ProductDetail() {
  useScrollTop();

  return <div>Detalle del producto</div>;
}

export default Products;