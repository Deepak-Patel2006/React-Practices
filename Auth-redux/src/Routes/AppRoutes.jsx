import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/home.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Authlayout from "../layouts/Authlayout.jsx";
import Mainlayout from "../layouts/Mainlayout.jsx";
import Contact from "../pages/Contact.jsx";
import About from "../pages/About.jsx";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addUser } from "../features/AuthSlice.jsx";
import { useEffect } from "react";
import Authprotect from "./protected/Authprotect.jsx";
import Mainprotect from "./protected/Mainprotect.jsx";

const AppRoutes = () => {
  let dispatch = useDispatch();

  const hydrate = () => {
    console.log("hydration processed.....");
    let loggedUser = JSON.parse(localStorage.getItem("loggedIn"));

    if (!loggedUser) {
      toast.error("Error from redux logged user not found !!!");
      return;
    }

    dispatch(addUser(loggedUser));
  };

  useEffect(() => {
    hydrate();
  }, []);

  let router = createBrowserRouter([
    {
      path: "/",
      elsement: <Authprotect />,
      children: [
        {
          path: "",
          element: <Authlayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "/register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/main",
      element: <Mainprotect />,
      children: [
        {
          element: <Mainlayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
            {
              path: "/main/contact",
              element: <Contact />,
            },
            {
              path: "/main/about",
              element: <About />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
