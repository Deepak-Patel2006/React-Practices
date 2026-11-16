import { useContext } from "react";
import { Myshop } from "../context/Mywebs";

const Product = ({ product})=>{

  let {setcartItems} = useContext(Myshop)

  const cartclick = ()=>{
    setcartItems((previous)=>[...previous, product]);
  }


  return (
    <div className="w-full max-w-[295px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-400 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="relative flex h-56 items-center justify-center bg-gray-400 p-6">

        {/* Product image */}
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 hover:scale-110"
        />

        <span className="absolute left-3 top-3 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
          {product.category}
        </span>
      </div>

        {/* Product details */}
      <div className="p-5">

        <h2 className="mb-2 line-clamp-1 text-lg font-bold text-blue-800">
          {product.title}
        </h2>

        <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-relaxed text-black">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2 text-sm">
          <span className="font-semibold text-yellow-500">
            ⭐ {product.rating.rate}
          </span>

          <span className="text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-2">

          <h3 className="text-2xl font-extrabold text-gray-900">
            ${product.price}
          </h3>

          <button
            onClick={cartclick}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-90">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default Product;
