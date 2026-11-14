import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";

import "../App.css";

const Form = ({users,setToggle,update,setUsers,setUpdate}) => {

  let {
    register,
    handleSubmit,
    reset,
    formState:{errors},
  }= useForm({
    mode: "onChange",
    defaultValues:update
  });


  let formSubmit =(data)=>{
    
    if (update) {

      let updatedUser = users.map((val)=>{
        return val.id === update.id ? {...data} : val
      });

      setUsers(updatedUser);
      localStorage.setItem("users",JSON.stringify(updatedUser));
      setUpdate(null)
      
    } else{
      let info = [...users,{...data , id:nanoid()}]
      setUsers(info);
      localStorage.setItem("users",JSON.stringify(info))
    }

    reset();   
    setToggle((prev)=>!prev)
  }


  return (
    <div className="flex flex-col h-screen p-2 gap-4 items-center w-[80%]">
      <h1 className="font-bold text-2xl">Create User</h1>
      <form 
        onSubmit={handleSubmit(formSubmit)}
        className="flex flex-col w-90 gap-3 p-4 rounded bg-gray-700 border border-white "
        >
          
        {errors.Name && <p className="text-red-500">{errors.Name.message}</p>}

        <input 
          {...register("Name",{required:"Name is required"})}
          className="p-2 rounded-lg border border-white w-full"
          type="text" 
          placeholder="Name" />

        {errors.Team && <p className="text-red-500">{errors.Team.message}</p>}

        <input 
          {...register("Team", {required:"Team name is required"})}
          className="p-2 rounded-lg border border-white w-full"
          type="text" 
          placeholder="Team" />

        {errors.Role && <p className="text-red-500">{errors.Role.message}</p>}

        <input 
          {...register("Role", {required:"Role is required"})}
          className="p-2 rounded-lg border border-white w-full"
          type="text" 
          placeholder="Role" />

        {errors.jersey && <p className="text-red-500">{errors.jersey.message}</p>}

        <input 
          {...register("jersey",{
            required:"Jersey no is required",
            minLength:{
              value:1,
              message:"minimum 1 digits is required",
            },
            maxLength:{
              value:4,
              message:"Maximum 4 digits allowed",
            },  
          })}
          className="p-2 rounded-lg border border-white w-full" 
          type="Number"
          placeholder="Jersey-No" />
        {errors.url && <p className="text-red-500">{errors.url.message}</p>}

        <input 
          {...register("url",{required:"URL is required"})}
          className="p-2 rounded-lg border border-white w-full"
          type="url" 
          placeholder="Image" />

        <button
          className="border border-white p-2 rounded-lg bg-blue-700">
          Add-User 
        </button>

       </form>
    </div>
  );
};

export default Form;
