function Cart({ cart, removeFromCart, checkout }) {
  const total = cart.reduce(
    (acc, item) => acc + item.price.amount * item.quantity,
    0
  );

  const currency = cart.length > 0 ? cart[0].price.currency : "";

  return (
    <div className="cart">
      <h1 className="cart__title">Carrito de compras 🛒</h1>

      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          <div className="cart__items">
            {cart.map((item) => (
              <div key={item.id} className="cart__item">
                <div>
                  <h3>{item.name}</h3>
                  <p>Cantidad: {item.quantity}</p>
                  <p>
                    Precio: {item.price.currency}{" "}
                    {item.price.amount.toFixed(2)}
                  </p>
                  <p>
                    Subtotal: {item.price.currency}{" "}
                    {(item.price.amount * item.quantity).toFixed(2)}
                  </p>
                </div>

                <button
                  className="cart__remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <h2 className="cart__total">
            Total: {currency} {total.toFixed(2)}
          </h2>

          <button
            className="product-card__button--buy"
            onClick={checkout}
            style={{ marginTop: "20px", width: "100%" }}
          >
            Confirmar compra
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;