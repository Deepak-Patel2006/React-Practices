import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const Productsdetail = () => {

  let [singleproduct,setOneproduct] = useState({});

  let {id} = useParams();

  const oneproduct = async () => {
    try {
      let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setOneproduct(res.data);
    } catch (error) {
      console.log("Here some error in this lines of code !!!", error);
    }
  };

  useEffect(()=>{
    oneproduct();
  },[]);
    
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-5 mt-4 rounded">

      <div className=" w-full max-w-5xl bg-white rounded-3xl shadow-sm overflow-hidden grid md:grid-cols-2">

        {/* Product Image */}
        <div className="bg-gray-100 flex items-center justify-center p-10">
          <img
            src={singleproduct.image}
            alt={singleproduct.title}
            className="w-full max-w-sm h-[400px] object-contain mix-blend-multiply"
          />
        </div>

        {/* Product Information */}
        <div className="p-8 md:p-12 flex flex-col justify-center">

          <span className="text-sm uppercase tracking-widest text-orange-600 font-semibold mb-4">
            {singleproduct.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            {singleproduct.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="text-yellow-500 text-lg">
              ★★★★★
            </div>
            <span className="text-sm text-gray-500">
              {singleproduct.rating?.rate} ({singleproduct.rating?.count} reviews)
            </span>
          </div>

          {/* Price */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            ${singleproduct.price?.toFixed(2)}
          </h2>

          <div className="h-px bg-gray-200 mb-6" />

          {/* Description */}
          <h3 className="font-semibold text-gray-900 mb-3">
            Product Description
          </h3>

          <p className="text-gray-500 text-sm leading-7 mb-8">
            {singleproduct.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">

            <button className="flex-1 bg-black text-white py-4 rounded-xl font-semibold hover:bg-orange-600 transition">
              Add to Cart
            </button>

            <button className="px-6 py-4 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
              ♡
            </button>

          </div>

          <p className="text-xs text-gray-400 mt-6">
            Product ID: #{singleproduct.id}
          </p>

        </div>
      </div>
    </div>
  );
}
export default Productsdetail
