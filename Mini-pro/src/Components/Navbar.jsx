import { useContext } from "react";
import "../index.css";
import { Myprops } from "../context/Myprops";

const Navbar = () => {

  let {setToggle} = useContext(Myprops)

  return (
    <div className="flex justify-between px-4 py-2 bg-gray-700 items-center rounded-md">
      <div>
        <img
          className="rounded-full"
          width={60}
          src="https://imgs.search.brave.com/oiWPlIHYRI0JDRi3A_1oFZtLm4gwjuJncg8CW9VrvDg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZHd1ZFZUTE9n/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5qcGVnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTc5MjE0NTA5NzEy/Mg"
          alt=""
        />
      </div>
      <div className="flex gap-6 font-semibold">
        <p 
           onClick ={()=>{
              setToggle(true)
            }}
          className="cursor-pointer"
          > Home </p>
        <p
          onClick={() => {
            setToggle(false);
          }}
          className="cursor-pointer"
          > Cart </p>
      </div>
      <button className="px-5 py-2 bg-linear-to-r from-blue-500 to-pink-500 rounded-xl cursor-pointer duration-200 hover:scale-105 active:scale-95">
        Login
      </button>
    </div>
  );
};

export default Navbar;
