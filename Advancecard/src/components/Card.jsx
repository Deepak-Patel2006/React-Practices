import React from 'react'
import '../App.css'

const Card = ({players,setToggle,deleteUser,setUpdate}) => {
  
  const updateclick = ()=>{
    setUpdate(players);
    setToggle((prev)=>!prev);
  }
  
  return (
    <div className=' w-55 border border-white p-2 rounded-md flex flex-col gap-2 bg-amber-400'>
      <div className='h-60 w-50'>
        <img 
            className="object-cover h-full w-full rounded-lg"
            src={players.url} alt="User-Card" />
      </div>
      <div className='flex flex-col gap-.5'>
        <p className='text-lg font-bold'>Name :- {players.Name}</p>
        <p className='text-md font-semibold'>Role :- {players.Role}</p>
        <p className='text-md'>Team :- {players.Team}</p>
        <p className='text-md'>Jersey no :- {players.jersey}</p>
      </div>
      <div className='flex justify-between gap-2 px-2'>
        <button 
          onClick={updateclick}
          className='bg-green-500 w-20 rounded-sm'>
          Update</button>
        <button 
          onClick={()=> deleteUser(players.id)}
          className='bg-red-500 w-20 rounded-sm'>
          Delete</button>
      </div>
    </div>
  )
}

export default Card;