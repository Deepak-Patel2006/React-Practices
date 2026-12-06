import { useState } from 'react'
import './index.css'

function App() {

  const [color,setColor] = useState('cyan');

  return (
    <div className='w-full h-screen duration-300' style={{backgroundColor: color}}>
      <div className=''></div>
      <div className='fixed flex flex-wrap justify-center bottom-15 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center  gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button onClick={()=> setColor("#E7000B")}
           className='outline-none px-8 py-4 rounded-full bg-red-600 shadow-large text-white' >Red</button>
          <button onClick={()=> setColor("#193CB8")}
          className='outline-none px-8 py-4 rounded-full bg-blue-800 shadow-large text-white' >Blue</button>
          <button onClick={()=> setColor("#F472B6")}
          className='outline-none px-8 py-4 rounded-full bg-pink-400 shadow-large text-white'>Pink</button>
          <button onClick={()=> setColor("#008235")}
          className='outline-none px-8 py-4 rounded-full bg-green-700 shadow-large text-white' >Green</button>
          <button onClick={()=> setColor("#F0B100")}
          className='outline-none px-8 py-4 rounded-full bg-yellow-500 shadow-large text-white' >Yellow</button>
        </div>
      </div>
    </div>
  )
}

export default App