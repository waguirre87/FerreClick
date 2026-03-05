function CartItem({ item }) {
  return (
    <div>
      <h4>{item.name}</h4>
      <p>Cantidad: {item.quantity}</p>
      <p>Total: S/ {item.price * item.quantity}</p>
    </div>
  );
}

export default CartItem;