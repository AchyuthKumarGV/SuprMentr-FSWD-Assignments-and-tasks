import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <Products />
      <Cart />
    </div>
  );
}

export default App;