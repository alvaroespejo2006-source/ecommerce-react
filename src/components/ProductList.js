import React from "react";
import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductList() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Productos</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;