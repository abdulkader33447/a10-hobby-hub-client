import React, { useContext, useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import { AuthContext } from "../contexts/AuthContext";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyGroups = () => {
  const [groups, setGroups] = useState([]);
  // console.log(groups);
  const { user } = useContext(AuthContext);
  const userEmail = user?.email;

  useEffect(() => {
    if (userEmail) {
      // -----fetch data based on logged in user ------
      fetch(
        `https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/myGroups?email=${userEmail}`
      )
        .then((res) => res.json())
        .then((data) => setGroups(data));
    }
  }, [userEmail]);

  // delete
  const handleDeleteGroup = (_id) => {
    // console.log("delete clicked", _id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      // console.log(result.isConfirmed);

      if (result.isConfirmed) {
        // start deleting the group
        fetch(
          `https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            // console.log("after delete", data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your group has been deleted.",
                icon: "success",
                timer: 2000,
              });

              // remove the group from the ui
              const remainingGroup = groups.filter(
                (group) => group._id !== _id
              );
              setGroups(remainingGroup);
            }
          });
      }
    });
  };
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-388px)] sm:w-10/12 mx-auto p-2 mb-15">
        <h1 className="sm:text-4xl text-3xl font-semibold text-center my-5">
          my groups page
        </h1>
        <table className="table-auto w-full text-left bg-[#EEF5FF] rounded-box">
          <thead>
            <tr className=" bg-gray-200 sm:text-xl text-xs sm:font-bold font-light">
              <th className="p-2">Group Name</th>
              <th className="p-2">Category</th>
              <th className="p-2">Start Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {groups?.map((group) => (
              <tr key={group._id} className="sm:text-lg text-xs">
                <td className="p-2">{group.groupName}</td>
                <td className="p-2">{group.hobbyCategory}</td>
                <td className="p-2">{group.startDate}</td>
                <td className="p-2 space-x-2 space-y-2">
                  <Link
                    to={`/updateGroup/${group._id}`}
                    className="bg-blue-500 text-white sm:px-2 px-1 sm:py-1 rounded"
                  >
                    Update
                  </Link>
                  <button
                    onClick={() => handleDeleteGroup(group._id)}
                    className="bg-red-500 cursor-pointer text-white sm:px-2 px-1 sm:py-1 rounded "
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        {groups.length === 0 && (
          <div className="text-center my-5">
            <p className="mb-2">You haven’t created any groups yet.</p>
            <Link
              to="/create-group"
              className="hover:bg-[#c9ddf6] bg-[#b4d4ff]  px-4 py-2 rounded"
            >
              Go to Create Group
            </Link>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default MyGroups;
