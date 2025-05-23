import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet, useLoaderData } from "react-router";
import Slider from "./Slider";
import Footer from "../Footer";
import Testimonials from "./Testimonials";
import WhyChoose from "./WhyChoose";
import Featured from "./Featured";

const HomePage = () => {
  const groups = useLoaderData();
  // console.log(groups);

  const [displayGroups, setDisplayGroups] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (showAll) {
      setDisplayGroups(groups);
    } else {
      setDisplayGroups(groups.slice(0, 6));
    }
  }, [groups, showAll]);

  return (
    <div>
      <Navbar></Navbar>
      <main>
        <Outlet />
        <Slider />
        <div className="my-20 sm:w-10/12 w-11/12 mx-auto place-items-center">
          <h1 className="sm:text-4xl text-3xl mb-5 font-semibold text-center">
            Featured Groups
          </h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-5">
            {displayGroups?.map((group) => (
              <Featured key={group._id} group={group} />
            ))}
          </div>
          <button
            className="mt-7 btn border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff]"
            type="submit"
            onClick={() => {
              setShowAll((prv) => !prv);
              if (showAll) window.scroll(0, 710);
            }}
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        </div>
        <Testimonials />
        <WhyChoose />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
