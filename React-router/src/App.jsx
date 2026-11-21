/*
React router ka use hota hai kyuki ye bina page reload ke ek page se dusre page me jaane me help karta hai.React router teen approaches ke through use kiya jaa sakta hai:
1. Declarative approach
2. Data approach
3. Framework approach  // ye jyada use nahi hota hai.

React router simple teen approaches ke through use kiya jaa sakta hai lekin hum sirf
do tareeka hi padhenge declarative,data and framework hume framework nahi padhna hai.Declarative approach 
backend me context api use karta hai.

*Agar hume kisi bhi page me jaake wapas aana hai to hum useNavigate hook ka use karenge.
*Agar hum kisi bhi page ke upar se ek child page me jaa rahe hai to hum Outlet ka use karenge.Outlet ke andar hum child page ka component render karenge.
*

*/

import './index.css'
import Navbar from './Components/Navbar'
import Routee from './Routes/Routee';

function App() {

  return (
    <div className='h-screen text-white bg-black p-4'>
      <Navbar/> 
      <Routee/>  
    </div>
  )
}

export default App
