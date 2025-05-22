import React from "react";
import { Link } from "react-router";

const Group = ({ group }) => {
  const { description, groupName, imageURL, _id } = group;
  return (
    <div>
      <div className="card bg-base-100 image-full h-full shadow-sm">
        <figure>
          <img src={imageURL} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h1 className="card-title sm:text-3xl text-2xl">{groupName} group</h1>
          <p>
            {description.length > 200 ? (
              <>
                {" "}
                {description.slice(0, 200)}... {""} <Link to={`/group-detail/${_id}`} className="text-blue-400 underline">Read More</Link>
              </>
            ) : (
              description
            )}
          </p>
          <div className="card-actions justify-end">
            <Link to={`/group-detail/${_id}`}>
              <button className="btn border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff]">
                See More
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Group;
