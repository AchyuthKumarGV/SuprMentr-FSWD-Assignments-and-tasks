import { useState, useEffect } from "react";

function ProductList() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };
   const removeFromCart = (indexToRemove) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
  };
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);


  useEffect(() => {
    console.log("Cart updated:", cart);
  }, [cart]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛍️ Product List</h2>
      <h3>Cart Items: {cart.length}</h3>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "8px"
          }}
        >
          <h4>{product.name}</h4>
          <p>Price: ₹{product.price}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}

      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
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

export default ProductList;