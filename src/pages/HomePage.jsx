import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";
import Slider from "./Slider";
import Footer from "../Footer";
import Testimonials from "./Testimonials";

const HomePage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <Outlet />
        <Slider />
        <Testimonials/>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
