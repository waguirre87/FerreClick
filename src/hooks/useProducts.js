import { useState, useMemo, useEffect  } from "react";
import { productsData } from "../data/products";

export function useProducts() {
  const [searchTerm, setSearchTerm] = useState("");

  const products = useMemo(() => {
    const term = (searchTerm || "").toLowerCase();

    return productsData.filter((product) => {
      const name = product?.name?.toLowerCase() || "";
      const category = product?.category?.toLowerCase() || "";
      const brand = product?.brand?.toLowerCase() || "";
      const description = product?.description?.toLowerCase() || "";

      return (
        name.includes(term) ||
        category.includes(term) ||
        brand.includes(term) ||
        description.includes(term)
      );
    });
  }, [searchTerm]);

  return { products, setSearchTerm };
}