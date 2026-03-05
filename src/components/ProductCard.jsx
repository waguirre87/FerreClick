import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      
      <Link to={`/products/${product.id}`} className="product-card__link">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
        />
      </Link>

      <div className="product-card__body">
        
        <Link to={`/products/${product.id}`} className="product-card__link">
          <h2 className="product-card__name">{product.name}</h2>
        </Link>

        <p className="product-card__brand">
          {product.brand} | {product.company}
        </p>

        <p className="product-card__short-desc">
          {product.shortDescription}
        </p>

        <p className="product-card__price">
          {product.price.currency} {product.price.amount.toFixed(2)}
        </p>

        <p className="product-card__stock">
          Stock disponible: {product.stock.quantity}
        </p>

        <p className="product-card__rating">
          ⭐ {product.rating}
        </p>

        <button
  className={`product-card__button ${
    product.stock.quantity === 0
      ? "product-card__button--disabled"
      : ""
  }`}
  disabled={product.stock.quantity === 0}
  onClick={() => addToCart(product)}
>
  {product.stock.quantity === 0 ? "Sin stock" : "Agregar al carrito"}
</button>
      </div>
    </article>
  );
}



export default ProductCard;