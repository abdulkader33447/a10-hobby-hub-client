import React from "react";
import imgOne from "../assets/Untitled design.png";
import imgTwo from "../assets/pexels-freestockpro-319934.jpg";
import imgThree from "../assets/pexels-vika-glitter-392079-1094072.jpg";
import imgLast from "../assets/pexels-heftiba-1194433.jpg";

const Slider = () => {
  return (
    <div>
      <div className="carousel w-full">
        {/* img--1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <img src={imgOne} className="w-full h-[600px] object-cover" />

          {/* Overlay Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center ">
            <div className="text-center  px-4">
              <h1 className="sm:text-6xl text-3xl font-bold mb-4">Welcome to HobbyHub</h1>
              <p className="text-lg">
                Discover groups and connect through shared hobbies!
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between">
            <a href="#slide4" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        {/* img--2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <img src={imgTwo} className="w-full h-[600px] object-cover" />

          {/* Overlay Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center ">
            <div className="text-center  px-4">
              <h1 className="sm:text-6xl text-3xl font-bold mb-4">Welcome to HobbyHub</h1>
              <p className="text-lg">
                Discover groups and connect through shared hobbies!
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        {/* img--3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <img src={imgThree} className="w-full h-[600px] object-cover" />

          {/* Overlay Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center ">
            <div className="text-center  px-4">
              <h1 className="sm:text-6xl text-3xl font-bold mb-4">Welcome to HobbyHub</h1>
              <p className="text-lg">
                Discover groups and connect through shared hobbies!
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide4" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        {/* img--4 */}
        <div id="slide4" className="carousel-item relative w-full">
          <img src={imgLast} className="w-full h-[600px] object-cover" />

          {/* Overlay Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center ">
            <div className="text-center  px-4">
              <h1 className="sm:text-6xl text-3xl font-bold mb-4">Welcome to HobbyHub</h1>
              <p className="text-lg">
                Discover groups and connect through shared hobbies!
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
