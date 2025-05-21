import React from 'react';
import { useLoaderData } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer';

const GroupDetail = () => {
  const groupDetails = useLoaderData()
  console.log(groupDetails);

  const {description,imageURL}=groupDetails;
  return (
    <div>
      <Navbar/>
      <div className="min-h-[calc(100vh-288px)] sm:w-10/12 mx-auto p-2 mb-15">

      <h1>Group detail</h1>
      {/* <img src={imageURL} alt="" /> */}
      </div>
      <Footer/>
    </div>
  );
};

export default GroupDetail;