import React from "react";
import sarahImg from "../assets/large-1719849885-31a6c24fd5be507f08526717cb94c452.jpg";
import jamesImg from "../assets/29187_v9_bc.jpg";
import priyaImg from "../assets/Pai-Priya-K._30092167_20220613.jpg";
import michael from "../assets/Strawberry_Norway_Bergen_Accommodation_Hotel_city_shopping_fashion_designer_tailor_T-Michael_RAIN_accessories_clothing_store_men.jpg";
import emilyImg from "../assets/large-1718637158-999500025fa0e490debf63c49245b555.jpg";
import devidImg from "../assets/10-david-solola-ebook.jpg";

const Testimonials = () => {
  return (
    <div className="my-20 sm:w-10/12 w-11/12 mx-auto">
      <h1 className="sm:text-4xl text-3xl font-semibold text-center">
        Stories from Happy Hobbyists
      </h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 w-11/12 mx-auto my-10">
        {/* card-1 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={sarahImg} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "Joining HobbyHub completely changed my social life! I found
              amazing groups that match my interests and met so many like-minded
              people."
            </p>
            <h2 className="font-semibold">__Sarah M.</h2>
          </div>
        </div>
        {/* card-2 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={jamesImg} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "The platform is super easy to use, and the community is really
              supportive. I've discovered new hobbies and friends along the
              way."
            </p>
            <h2 className="font-semibold">__ James L.</h2>
          </div>
        </div>
        {/* card-3 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={priyaImg} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "HobbyHub helped me stay motivated and engaged in my passions. The
              group activities are well-organized and fun."
            </p>
            <h2 className="font-semibold">__Priya K..</h2>
          </div>
        </div>
        {/* card-4 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={michael} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "I love how diverse the groups are on HobbyHub. Whether it’s
              painting, hiking, or book clubs, there’s something for everyone!"
            </p>
            <h2 className="font-semibold">__ Michael T.</h2>
          </div>
        </div>
        {/* card-5 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={emilyImg} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "Thanks to HobbyHub, I’ve not only developed my skills but also
              built lasting friendships. Highly recommend it!"
            </p>
            <h2 className="font-semibold">__Emily R.</h2>
          </div>
        </div>
        {/* card-6 */}
        <div className="card lg:card-side bg-base-100 shadow-sm">
          <figure className="w-full">
            <img src={devidImg} alt="Album" />
          </figure>
          <div className="card-body">
            <p>
              "A great community platform that brings people together through
              shared interests. It’s been a wonderful experience for me."
            </p>
            <h2 className="font-semibold">__David S.</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
