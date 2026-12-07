import "../index.css";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between px-4 py-2 bg-gray-700 items-center rounded-md">
      <div>
        <img
          className="rounded-full"
          width={60}
          src="https://imgs.search.brave.com/JFLFuU8cKVDrcKxhNNH_Rd-J_Xk7ItxQoDiS7ZmcQtQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzhlLzE4/LzU3LzhlMTg1N2Mw/MDJhMTE0MjBkZWZm/ZjVlM2IxNmI1M2Mz/LmpwZw"
          alt=""
        />
      </div>
      <div className="flex gap-6 font-semibold">
        <NavLink className="cursor-pointer" to={"/"}>Home</NavLink>
        <NavLink className="cursor-pointer" to={"/about"}>About</NavLink>
        <NavLink className="cursor-pointer" to={"/contact"}>Contact</NavLink>
        <NavLink className="cursor-pointer" to={"/products/:id"}>Products</NavLink>
      </div>
      <button className="px-5 py-2 bg-linear-to-r from-blue-500 to-pink-500 rounded-xl cursor-pointer duration-200 hover:scale-105 active:scale-95">
        Login
      </button>
    </div>
  );
};

export default Navbar;