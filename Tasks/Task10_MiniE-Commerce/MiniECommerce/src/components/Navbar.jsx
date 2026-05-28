import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: "10px", background: "#ddd" }}>
      <h3>🛒 Cart Items: {cart.length}</h3>
    </div>
  );
}

export default Navbar;