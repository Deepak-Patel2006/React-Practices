import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { decre, incre, incrementVal } from '../features/CounterSlice';

const Home = () => {

  let [add,setAdd] = useState()
  let dispatch = useDispatch();
  let {count} = useSelector((store)=> store.counter);
  console.log(count);
  

  return (
    <div className='h-screen bg-black gap-5 text-white flex flex-col items-center justify-center'>
      <h1>The value of counter is :- {count}</h1>
      <button 
        onClick={()=> dispatch(incre())}
        className='border p-2 w-50 border-red-500 active:scale-95 rounded-xl bg-green-200 text-black'
      >
        Increment
      </button>
      <button 
        onClick={()=> dispatch(decre())}
        className='border p-2 w-50 border-red-500 active:scale-95 rounded-xl bg-green-200 text-black'
      >
        Decrement
      </button>
      <div>
        <input
          type='text'
          className='border border-red-500 w-50 p-2 rounded-xl text-center bg-gray-300 text-black'
          placeholder='Enter no to add'
          onChange={(e)=> setAdd(e.target.value)}
        />
        <button 
          onClick={()=> dispatch(incrementVal(Number(add)))}
          className='border border-red-500 text-black p-2 rounded-xl bg-amber-300 active:scale-95'>
          Add to count
        </button>
      </div>
    </div>
  )
}

export default Home

