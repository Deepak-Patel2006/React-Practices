import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { addUser } from "../features/AuthSlice";
import {toast} from 'react-toastify'

export const useAuthhook = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  let dispatch = useDispatch()

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [registerUsers, setRegusers] = useState(JSON.parse(localStorage.getItem('Users'))|| []);

  // login logic
  const formsubmitlogin = (data) => {
    
    console.log(data);
    let logged = registerUsers.find((val)=>{
        return val.email === data.email && val.password === data.password ;
    });

    if(!logged){
        toast.error('Something wrong you entered !!!');
        return
    }

    dispatch(addUser(logged));
    localStorage.setItem("loggedIn",JSON.stringify(logged));
    toast.success("User Loggedin successfully !!!")
    reset();
  };

  //Register logic
  const formsubmit = (data) => {
    let users = [...registerUsers, data];
    console.log(users);
    toast.success('User registerd successfully !!!')
    setRegusers(users);
    localStorage.setItem('Users',JSON.stringify(users));
    reset();
  };

  return {
    formsubmit,
    formsubmitlogin,
    register,
    handleSubmit,
    errors,
    navigate,
    showPassword,
    setShowPassword,
  };
};
