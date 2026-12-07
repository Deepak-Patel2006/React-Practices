import { useContext, useEffect } from "react";
import axios from "axios";
import Mystore from "../Context/Dynamic.jsx";
import Product from "../Components/Products.jsx";

const Home = () => {
  let { setProducts, products } = useContext(Mystore);

  const allproducts = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Here some error in this lines of code !!!", error);
    }
  };

  useEffect(()=>{
    allproducts();
  },[]);

  console.log(products);

  return (
    <div className="flex flex-wrap gap-4 py-4">
        {
            products.map((val)=>{
                return <Product key={val.id} product={val}/>
            })
        }
    </div>
  )      
};

export default Home;
