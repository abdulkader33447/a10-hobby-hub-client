import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";
import Slider from "./Slider";

const HomePage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <h1>home page</h1>
        <Outlet />
        <Slider/>
      </main>
    </div>
  );
};

export default HomePage;
