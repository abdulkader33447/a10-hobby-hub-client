import React from "react";
import imgOne from "../assets/pexels-diohasbi-3280130.jpg";
import imgTwo from "../assets/pexels-rdne-7551458.jpg";
import imgBanner from "../assets/pexels-rdne-7551780.jpg";

const WhyChoose = () => {
  return (
    <div>
      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
          <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
            <span className="relative inline-block">
              <svg
                viewBox="0 0 52 24"
                fill="currentColor"
                className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-blue-gray-100 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
              >
                <defs>
                  <pattern
                    id="2feffae2-9edf-414e-ab8c-f0e6396a0fc1"
                    x="0"
                    y="0"
                    width=".135"
                    height=".30"
                  >
                    <circle cx="1" cy="1" r=".7" />
                  </pattern>
                </defs>
                <rect
                  fill="url(#2feffae2-9edf-414e-ab8c-f0e6396a0fc1)"
                  width="52"
                  height="24"
                />
              </svg>
              <span className="relative">Why</span>
            </span>{" "}
            Choose HobbyHub?
          </h2>
          <p className="text-base text-gray-700 md:text-lg">
            "Because finding your people should be fun and effortless!"
          </p>
        </div>
        <div className="grid max-w-screen-lg gap-8 lg:grid-cols-2 sm:mx-auto">
          <div className="grid grid-cols-2 gap-5">
            <img
              className="object-cover w-full h-56 col-span-2 rounded shadow-lg"
              src={imgBanner}
              alt=""
            />
            <img
              className="object-cover w-full h-48 rounded shadow-lg"
              src={imgTwo}
              alt=""
            />
            <img
              className="object-cover w-full h-48 rounded shadow-lg"
              src={imgOne}
              alt=""
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="pb-4 mb-4 border-b">
              <h6 className="mb-2 font-semibold leading-5">
                🎯Tailored for Your Interests
              </h6>
              <p className="text-sm text-gray-900">
                Discover and join groups that match your passions.
              </p>
            </div>
            <div className="pb-4 mb-4 border-b">
              <h6 className="mb-2 font-semibold leading-5">
                🤝Built-in Community Support
              </h6>
              <p className="text-sm text-gray-900">
                Engage in vibrant, hobby-based communities with like-minded
                people.
              </p>
            </div>
            <div>
              <h6 className="mb-2 font-semibold leading-5">
                📍Location-Based Discovery
              </h6>
              <p className="text-sm text-gray-900">
                Find hobby groups near you and meet offline too.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
