import { useParams } from "react-router-dom";
import useScrollTop from "../hooks/useScrollTop";

function ProductDetail({ products }) {
  useScrollTop();
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.longDescription}</p>
    </div>
  );
}

export default ProductDetail;