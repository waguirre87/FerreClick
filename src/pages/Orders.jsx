function Orders({ orders, returnOrder }) {
  return (
    <div className="orders">
      <h1 className="cart__title">Mis Pedidos 📦</h1>

      {orders.length === 0 ? (
        <p>No hay pedidos realizados.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-card__header">
              <p><strong>Pedido N°:</strong> {order.id}</p>
              <p><strong>Fecha:</strong> {order.date}</p>
              <p><strong>Estado:</strong> {order.status}</p>
            </div>

            <div className="order-card__items">
              {order.items.map((item) => (
                <div key={item.id} className="order-card__item">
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
                </div>
              ))}
            </div>

            <h2 className="order-card__total">
              Total: {order.items[0].price.currency}{" "}
              {order.total.toFixed(2)}
            </h2>

            {order.status === "Comprado" && (
              <button
                className="cart__remove"
                onClick={() => returnOrder(order.id)}
              >
                Devolver Pedido
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;