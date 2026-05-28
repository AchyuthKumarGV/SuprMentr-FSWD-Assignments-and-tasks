import { useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "iPhone", category: "Electronics", price: 85750 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 499 },
  { id: 3, name: "Laptop", category: "Electronics", price: 72999 },
  { id: 4, name: "Walkmate", category: "Footwear", price: 399 },
  { id: 5, name: "Headphones", category: "Electronics", price: 3000 },
  { id: 6, name: "Puma", category: "Footwear", price: 2800 },
];

function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter((p) => p.category === category);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="container">
      <h1>📄 Product Listing UI</h1>

      <h2>Cart Items: {cart.length}</h2>

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Footwear">Footwear</option>
      </select>

      <div className="grid">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price}
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    marginLeft: "10px",
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h3>Total Price: ₹{totalPrice}</h3>
        </>
      )}
    </div>
  );
}

export default App;