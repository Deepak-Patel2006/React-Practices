import React from 'react'
import {Outlet, useNavigate } from 'react-router'

const Home = () => {

  let navigate = useNavigate();

  return (
    <div className='mx-8'>
      From Home
      <button 
        onClick={()=> navigate('/Nested')}
        className='px-8 border-2 border-amber-500'
        >
        Click
      </button>
      <Outlet/>
    </div>
  )
}

export default Home
