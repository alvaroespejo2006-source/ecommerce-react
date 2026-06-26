import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import ProductList from "./ProductList";

function Home() {
  const { user } = useContext(UserContext);

  return (
    <div style={{ padding: "20px" }}>
      {user && (
        <p>Bienvenido de vuelta, <strong>{user.name}</strong> 👋</p>
      )}
      <ProductList />
    </div>
  );
}

export default Home;