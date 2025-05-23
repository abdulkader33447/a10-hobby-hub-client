import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";

const GroupDetail = () => {
  const [showFull, setShowFull] = useState(false);
  const groupDetails = useLoaderData();
  // console.log(groupDetails);

  const {
    description,
    groupName,
    hobbyCategory,
    imageURL,
    maxMembers,
    meetingLocation,
    startDate,
    userEmail,
    userName,
    _id,
  } = groupDetails;

  const isExpired = new Date(startDate) < new Date();
  return (
    <div>
      <Navbar />
      <div>
        <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
          <div className="grid gap-5 row-gap-10 lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div className="max-w-xl mb-6">
                <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-none">
                  {groupName}
                </h2>

                <p className="text-base text-gray-700 md:text-lg">
                  {/* {description.length > 200 ? (
                    <>
                      {" "}
                      {description.slice(0, 200)}... {""}{" "}
                      <Link to="">Read More</Link>
                    </>
                  ) : (
                    description
                  )} */}

                  {/* {description.length > 200 && !showFull ? (
                    <>
                      {description.slice(0, 200)}...
                      <button
                        onClick={() => setShowFull(true)}
                        className="text-blue-600 ml-1 underline"
                      >
                        Read More
                      </button>
                    </>
                  ) : (
                    description
                  )} */}

                  {description.length > 200 ? (
                    <>
                      {showFull ? (
                        <>
                          {description}
                          <button
                            onClick={() => setShowFull(false)}
                            className="text-blue-600 ml-2 underline cursor-pointer"
                          >
                            See Less
                          </button>
                        </>
                      ) : (
                        <>
                          {description.slice(0, 200)}...
                          <button
                            onClick={() => setShowFull(true)}
                            className="text-blue-600 ml-2 underline cursor-pointer"
                          >
                            See More
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    description
                  )}
                </p>
                <h2></h2>
              </div>
              <p className="mb-4 text-sm font-bold tracking-widest uppercase">
                Hobby category :{" "}
                <span className="text-gray-500">{hobbyCategory}</span>
              </p>
              <div className="grid space-y-3 sm:gap-2 sm:grid-cols-2 sm:space-y-0">
                <ul className="space-y-3">
                  <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Max member
                    <span className="text-gray-400"> : {maxMembers}</span>
                  </li>
                  <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Meeting location{" "}
                    <span className="text-gray-400"> : {meetingLocation}</span>
                  </li>
                  <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Event Start date
                    <span className="text-gray-400"> : {startDate}</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Host name
                    <span className="text-gray-400"> : {userName}</span>
                  </li>
                  <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Host Email{" "}
                    <span className="text-gray-400">: {userEmail}</span>
                  </li>
                  {/* <li className="flex">
                    <span className="mr-1">
                      <svg
                        className="w-5 h-5 mt-px text-deep-purple-accent-400"
                        stroke="currentColor"
                        viewBox="0 0 52 52"
                      >
                        <polygon
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          points="29 13 14 29 25 29 23 39 38 23 27 23"
                        />
                      </svg>
                    </span>
                    Satoshi Nakamoto
                  </li> */}
                </ul>
              </div>
              {isExpired ? (
              <p className="text-center">The group is no longer active</p>
            ) : (
              <button className="btn btn-block mt-4 border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff]">
                Join Group
              </button>
            )}
            </div>
            

            <div>
              <img
                className="object-cover w-full h-56 rounded shadow-lg sm:h-96"
                src={imageURL}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GroupDetail;
