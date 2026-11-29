import { createContext, useState } from "react";

export const Myprops = createContext();

export const Contextprovider = ({children}) => {

    const [toggle, setToggle] = useState(true)
    const [cart,setCart] = useState([]);

    const Quant = (id)=>{
        setCart((prev)=>{
            return prev.map((val)=>{
                return val.id === id ? {...val, minquantity: val.minquantity+1, cartprice: val.price *(val.minquantity+1) } : val 
            });
        });
    };

    const Decre = (id)=>{
        console.log(id);
        setCart((prev)=>{
            return prev.map((val)=>{
                return val.id === id ? {...val , minquantity: val.minquantity-1, price: val.price*(val.minquantity-1) } : val
            })
        })
    }

    console.log(cart);
    
    return (
        <Myprops.Provider value= {{toggle,setToggle,cart,setCart,Quant,Decre}}>
            {children}
        </Myprops.Provider>
    )

};
