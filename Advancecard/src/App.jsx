import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Card from "./components/Card.jsx";
import Form from "./components/Form.jsx";
import { useState } from "react";

/* 
*Errors tab aata hai jab validations failed hota hai, Aur validations nhi register hi handle karti hai
*Array hamesha reference object leta hai,
*set function js ka part nahi hai aur wo react ke saath aaya hai isiliye ye ek async hai to iske liye maine tareeka use kiya hai
*filter ek method ai jo array ko change karke return karta hai
*Hum index ko kabhi bhi use nahi karte hai.

*/

function App() {

  console.log("form rendering!!!!!");

  const [toggle, setToggle] = useState(true);
  const [users, setUsers] = useState(()=>{
    return JSON.parse(localStorage.getItem("users")) || [] 
  });
  const [update,setUpdate]=useState(null)
    

  const deleteUser =(id)=>{
    console.log(id);
    
    let wipe = users.filter((val)=>{
      return val.id !== id 
    })

    console.log(wipe);
    localStorage.setItem("users",JSON.stringify(wipe))
    setUsers(wipe);
  }

  return (
    <div className="p-4 bg-black text-white flex flex-col gap-4">
      <Navbar setToggle={setToggle}/>
      {toggle ? (
        <div className="flex flex-wrap gap-4">
          {users.map((players) => (
            <Card 
              deleteUser={deleteUser}
              setUpdate={setUpdate}
              players={players} 
              key={players.id}
              setToggle={setToggle}
            />
          ))}
        </div>
      ):(
        <div className="h-[70%] flex justify-center items-center">
          <Form 
            update={update}
            users={users} 
            setUsers={setUsers}
            setToggle={setToggle}
            setUpdate={setUpdate}
          />
        </div>
      )}
    </div>
  );
}

export default App;
