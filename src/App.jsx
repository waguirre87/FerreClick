import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";
import { productsData } from "./data/products";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState(productsData);

  // 🛒 Agregar al carrito
  const addToCart = (product) => {
  const currentProduct = products.find((p) => p.id === product.id);

  if (!currentProduct || currentProduct.stock <= 0) {
    alert("No hay stock disponible");
    return;
  }

  setCart((prevCart) => {
    const existing = prevCart.find((item) => item.id === product.id);

    if (existing) {
      if (existing.quantity >= currentProduct.stock) {
        alert("Stock máximo alcanzado");
        return prevCart;
      }

      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevCart, { ...product, quantity: 1 }];
  });
};

  // ❌ Eliminar del carrito
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // ✅ Confirmar compra
 const checkout = () => {
  if (cart.length === 0) return;

  const total = cart.reduce(
    (acc, item) => acc + item.price.amount * item.quantity,
    0
  );

  const newOrder = {
    id: Date.now(),
    items: cart,
    total,
    date: new Date().toLocaleString(),
    status: "Comprado"
  };

  // 🔥 Descontar stock
  setProducts((prevProducts) =>
  prevProducts.map((product) => {
    const itemInCart = cart.find((item) => item.id === product.id);

    if (itemInCart) {
      return {
        ...product,
        stock: {
          ...product.stock,
          quantity: product.stock.quantity - itemInCart.quantity
        }
      };
    }

    return product;
  })
);

  setOrders((prev) => [...prev, newOrder]);
  setCart([]);
};

  // 🔄 Devolver pedido
  const returnOrder = (orderId) => {
  const orderToReturn = orders.find((order) => order.id === orderId);

  if (!orderToReturn) return;

  // 🔥 Reponer stock
  setProducts((prevProducts) =>
  prevProducts.map((product) => {
    const returnedItem = orderToReturn.items.find(
      (item) => item.id === product.id
    );

    if (returnedItem) {
      return {
        ...product,
        stock: {
          ...product.stock,
          quantity: product.stock.quantity + returnedItem.quantity
        }
      };
    }

    return product;
  })
);

  // Cambiar estado
  setOrders((prevOrders) =>
    prevOrders.map((order) =>
      order.id === orderId
        ? { ...order, status: "Devuelto" }
        : order
    )
  );
};

  return (
    <Router>
      <Navbar cart={cart} />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
  path="/products"
  element={
    <Products
      products={products}
      addToCart={addToCart}
    />
  }
/>
          
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                checkout={checkout}
              />
            }
          />
          <Route
            path="/orders"
            element={
              <Orders
                orders={orders}
                returnOrder={returnOrder}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
          <Route
  path="/products/:id"
  element={<ProductDetail products={products} />}
/>
        </Routes>
      </div>
       <Footer /> {/* 👈 AQUÍ SE MUESTRA */}
    </Router>
  );
}

export default App;