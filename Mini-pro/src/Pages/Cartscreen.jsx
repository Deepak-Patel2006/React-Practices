import { useContext } from "react";
import { Myprops } from "../context/Myprops";

function Cartscreen({ cart }){
  let {Quant,Decre,setCart} = useContext(Myprops);

  const totalPrice = cart.reduce((total, item) => total + item.cartprice, 0);

  let clearCart =(id)=>{
    console.log(id);
    let newcartItems = cart.filter((val)=>{
       return val.id !== id 
    })
    setCart(newcartItems)
  }

  let handleCart = (id)=>{
    clearCart(id);
  }


  return(
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Shopping Cart
          <span className="ml-2 text-lg font-medium text-gray-500">
            ({cart.length} Items)
          </span>
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                {/* Image */}
                <div className="flex h-36 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 p-4 sm:w-36">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {item.category}
                  </span>

                  <h2 className="mt-2 line-clamp-2 text-base font-bold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    ⭐ {item.rating.rate} ({item.rating.count} reviews)
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">
                      ${item.cartprice.toFixed(2)}
                    </h3>
                    <div className="text-gray-900 flex gap-2 font-bold text-xl ">
                      <p
                        onClick={()=>Decre(item.id)}
                        className="cursor-pointer">
                        -
                      </p>
                      <p>
                        { item.minquantity === 0 ?(
                          handleCart(item.id)
                        ):(
                          item.minquantity
                        )
                        }
                      </p>
                      <p
                        className="cursor-pointer"
                        onClick={()=>Quant(item.id)}>
                        +
                      </p>
                      
                    </div>
                    <button 
                      onClick={()=>clearCart(item.id)}
                      className="text-sm border-2 p-1 rounded-xl border-red-500 font-semibold text-red-500 transition hover:border-red-700 hover:bg-red-700 hover:text-white">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button className="mt-7 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95">
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Made with ❤️ by <span className="font-semibold text-gray-900">Deepak</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Cartscreen;
