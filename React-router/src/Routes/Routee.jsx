import React from "react";
import Home from "../Pages/Home"
import About from "../Pages/About"
import Contact from "../Pages/Contact"
import Nestedhome from "../Pages/Nestedhome";
import { Routes,Route } from "react-router";

const Routee = () => {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path='/Nested' element={<Nestedhome/>}/>
        </Route>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default Routee;
