import "../App.css";

const Navbar = ({ setToggle }) => {
  return (
    <div className="flex justify-between p-4 bg-gray-700 items-center rounded-md">
      <div>
        <img
          className="rounded-full"
          width={40}
          src="https://imgs.search.brave.com/X8lTGfHNWH-By8WtOpedA5O4E3eIfvKKGovCKqTfmZU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/aWNvbnM4LmNvbS9w/bGFzdGljaW5lLzEy/MDAvdXNlci5qcGc"
          alt=""
        />
      </div>
      <div className="flex gap-6 font-semibold">
        <p className="cursor-pointer"> Home </p>
        <p className="cursor-pointer">About</p>
        <p className="cursor-pointer">Contact</p>
      </div>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="p-2 bg-linear-to-r from-blue-500 to-pink-500 rounded-xl cursor-pointer duration-200 hover:scale-105"
      >
        Create-Users
      </button>
    </div>
  );
};

export default Navbar;
