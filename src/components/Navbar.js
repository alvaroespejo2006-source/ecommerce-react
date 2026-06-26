import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { CartContext } from "../context/CartContext";

function Navbar({ setPage }) {
  const { user, login, logout } = useContext(UserContext);
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ background: "#333", color: "#fff", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span onClick={() => setPage("home")} style={{ cursor: "pointer", fontWeight: "bold", fontSize: "1.2rem" }}>
        🛍️ Mi Tienda
      </span>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <span onClick={() => setPage("cart")} style={{ cursor: "pointer" }}>
          🛒 Carrito ({cart.length})
        </span>
        {user ? (
          <>
            <span>Hola, {user.name}</span>
            <button onClick={logout}>Cerrar sesión</button>
          </>
        ) : (
          <button onClick={() => login("Usuario")}>Iniciar sesión</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;