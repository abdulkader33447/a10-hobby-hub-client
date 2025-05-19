import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";

const HomePage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default HomePage;
