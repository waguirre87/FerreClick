import { Link } from "react-router-dom";

function Navbar({ cart }) {
  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2 className="navbar__logo">FerreClick 🔧</h2>

      <div className="navbar__links">
        <Link to="/" className="navbar__link">
          Inicio
        </Link>

        <Link to="/products" className="navbar__link">
          Productos
        </Link>

        <Link to="/cart" className="navbar__link">
          Carrito ({totalItems})
        </Link>
        <Link to="/orders" className="navbar__link">
          Pedidos
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;