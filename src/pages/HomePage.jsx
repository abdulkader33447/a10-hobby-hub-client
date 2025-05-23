import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet, useLoaderData } from "react-router";
import Slider from "./Slider";
import Footer from "../Footer";
import Testimonials from "./Testimonials";
import WhyChoose from "./WhyChoose";
import Featured from "./Featured";

const HomePage = () => {
  const groups = useLoaderData();
  console.log(groups);
  
  return (
    <div>
      <Navbar></Navbar>
      <main>
        <Outlet />
        <Slider />
        <div className="my-20 sm:w-10/12 w-11/12 mx-auto">
          <h1 className="sm:text-4xl text-3xl font-semibold text-center">Featured Groups</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-5">
            {groups?.map((group) => (
            <Featured key={group._id} group={group} />
          ))}
          </div>
        </div>
        <Testimonials />
        <WhyChoose />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
