import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";

const MyGroups = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-288px)] sm:w-10/12 mx-auto p-2 mb-15">
        <h1>my groups page</h1>
      </div>
      <Footer />
    </div>
  );
};

export default MyGroups;
