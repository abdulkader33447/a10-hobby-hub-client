import React from "react";
import Navbar from "../Navbar/Navbar";
import Loading from "./Loading";
import { useLoaderData } from "react-router";
import Footer from "../Footer";
import Group from "../Navbar/Group";

const AllGroups = () => {
  const groups = useLoaderData();
  // console.log(groups);
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-288px)] sm:w-10/12 mx-auto p-2 mb-15">
        <h1 className="text-center sm:text-5xl text-2xl font-semibold py-5">All the groups here</h1>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
          {groups.map((group) => (
          <Group
           key={group._id}
           group={group}>
           </Group>
        ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AllGroups;
