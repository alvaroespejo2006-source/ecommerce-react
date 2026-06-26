import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "16px", width: "200px", textAlign: "center" }}>
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "16px", width: "200px", textAlign: "center", position: "relative", zIndex: 1 }}></div>
      <img src={product.image} alt={product.name} style={{ width: "100%" }} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        style={{ background: "#333", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer" }}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductCard;