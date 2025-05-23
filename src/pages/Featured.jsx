
import { Link } from "react-router";

const Featured = ({ group }) => {
  // console.log(group);
  const { _id, groupName, imageURL, description } = group;

 
  return (
    <div>
      <div className="card bg-base-100  w-full  shadow-sm">
        <figure>
          <img className="w-[400px] h-[250px]" src={imageURL} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{groupName} group</h2>
          <p>
            {description.length > 100 ? (
              <>
                {description.slice(0, 100)}{" "}
                <Link
                  to={`/group-detail/${_id}`}
                  className="text-blue-600 underline"
                >
                  Read More
                </Link>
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

export default Featured;
