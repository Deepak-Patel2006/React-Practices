import { createContext, useState } from "react";


let Mystore = createContext();

export default Mystore;

export const Mydynamicsprovider = ({children}) =>{

    let [products,setProducts] = useState([])
    

    return (
        <Mystore.Provider value={{products,setProducts}}>
            {children}
        </Mystore.Provider>
    );
}

