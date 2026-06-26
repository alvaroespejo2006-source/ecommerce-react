import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, total } = useContext(CartContext);

  if (cart.length === 0) {
    return <div style={{ padding: "20px" }}>Tu carrito está vacío 🛒</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mi Carrito</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", borderBottom: "1px solid #eee", paddingBottom: "8px" }}
        >
          <span>{item.name} x{item.quantity}</span>
          <span>${(item.price * item.quantity).toFixed(2)}</span>
          <button
            onClick={() => removeFromCart(item.id)}
            style={{ background: "red", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer" }}
          >
            Eliminar
          </button>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;