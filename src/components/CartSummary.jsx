function CartSummary({ total }) {
  return (
    <div>
      <h3>Total: S/ {total}</h3>
      <button>Comprar</button>
    </div>
  );
}

export default CartSummary;