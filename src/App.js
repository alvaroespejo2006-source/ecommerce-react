import React, { useState } from "react";
import { UserProvider }  from "./context/UserContext";
import { CartProvider }  from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home   from "./components/Home";
import Cart   from "./components/Cart";

function App() {
  const [page, setPage] = useState("home");

  return (
    <UserProvider>
      <CartProvider>
        <Navbar setPage={setPage} />
        {page === "home" ? <Home /> : <Cart />}
      </CartProvider>
    </UserProvider>
  );
}

export default App;