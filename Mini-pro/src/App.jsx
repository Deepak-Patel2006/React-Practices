import "./index.css";
import axios from 'axios';
import { useState , useEffect, useContext } from "react";
import Navbar from "./Components/Navbar.jsx";
import Product from "./Components/Product.jsx";
// import Cart from "./Components/Cart.jsx";
import Cartscreen from "./Pages/Cartscreen.jsx";
import { Myprops } from "./context/Myprops.jsx";

function App() {

  let {toggle,cart} = useContext(Myprops)

  const [products,setProducts] =useState([]);
  
  let data = async()=>{
    try {
        let res = await axios.get('https://fakestoreapi.com/products');
        console.log(res.data);
        setProducts(res.data)
    } catch (error) {
      console.log("Errors in api ",error);
      
    } 
  };
  
  useEffect(()=>{
    data();
  },[]);

  return (
    <div className="p-4 bg-black text-white flex flex-col gap-4">
      <Navbar/>

      {toggle ? (
        <div className="flex flex-wrap gap-4">
          {products.map((value) => { 
            
            let inCart = cart.find((val)=>val.id === value.id)

           return(
           <Product 
              key = {value.id}
              inCart = {inCart}
              product={value}
            />)
          })}
        </div>
      ) : (
        <div>
          <Cartscreen cart={cart}/>
        </div>
      )}
    </div>
  );
}

export default App;
