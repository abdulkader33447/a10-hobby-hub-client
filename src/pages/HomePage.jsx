import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";
import Slider from "./Slider";
import Footer from "../Footer";
import Testimonials from "./Testimonials";
import WhyChoose from "./WhyChoose";

const HomePage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <Outlet />
        <Slider />

        <Testimonials/>

        <WhyChoose/>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
