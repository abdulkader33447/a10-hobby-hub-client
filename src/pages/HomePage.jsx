import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";
import Slider from "./Slider";
import Footer from "../Footer";

const HomePage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <h1>home page</h1>
        <Outlet />
        <Slider/>
      </main>
      <Footer/>
    </div>
  );
};

export default HomePage;
