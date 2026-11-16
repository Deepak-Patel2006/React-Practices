import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Product from "./components/Product.jsx";
import Cart from "./components/Cart.jsx";
import { useContext } from "react";
import { Myshop } from "./context/Mywebs.jsx";

function App() {

  let {setCart,cart,products} = useContext(Myshop);

  return (
    <div className="p-4 bg-black text-white flex flex-col gap-4">
      <Navbar setCart={setCart}/>

    {(cart)?
      (<div className="flex flex-wrap gap-4">
        {products.map((value) => (
          <Product 
            key={value.id} 
            product={value}
          />
        ))}
      </div>):(
        <div>
          <Cart/>
        </div>
      )
    }
    </div>
  );
}

export default App;
