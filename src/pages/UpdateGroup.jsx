import React, { useContext } from "react";
import { useLoaderData } from "react-router";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import { AuthContext } from "../contexts/AuthContext";
import Swal from "sweetalert2";

const UpdateGroup = () => {
  const { user } = useContext(AuthContext);
  const {
    description,
    groupName,
    // hobbyCategory,
    imageURL,
    maxMembers,
    meetingLocation,
    startDate,
    // userEmail,
    // userName,
    _id,
  } = useLoaderData();
  // console.log(userEmail);

  const handleUpdateGroup = (e) => {
    e.preventDefault();
    // console.log("after submit");

    const form = e.target;
    const formData = new FormData(form);
    const updateGroup = Object.fromEntries(formData.entries());
    // console.log(updateGroup);

    // send updated group to the db
    fetch(
      `https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group/${_id}`,
      {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(updateGroup),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            title: "Group updated successfully!",
            icon: "success",
            draggable: true,
            timer: 2000,
          });
        }
        // console.log(data);
      });
  };
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-388px)] sm:w-10/12 mx-auto p-2 mb-15">
        <h1 className="text-center sm:text-5xl text-2xl font-semibold py-5">
          Edit group{" "}
        </h1>
        <form
          onSubmit={handleUpdateGroup}
          className="fieldset bg-[#EEF5FF] border-base-300 rounded-box w-full mx-auto border p-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* input-1 */}
            <fieldset className="fieldset  rounded-box  p-2">
              <label className="label ">Group Name</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none outline-0 rounded-box"
                placeholder="Enter group name"
                name="groupName"
                defaultValue={groupName}
              />
            </fieldset>

            {/* input-2 */}
            <fieldset className="fieldset rounded-box p-2">
              <label className="label ">Hobby Category </label>
              <select
                name="hobbyCategory"
                id=""
                className="outline-none focus:bg-[#c9ddf6] bg-white p-[11px] rounded-box"
              >
                <option value="Drawing & Painting">Drawing & Painting</option>
                <option value="Photography">Photography</option>
                <option value="Video Gaming">Video Gaming</option>
                <option value="Fishing">Fishing</option>
                <option value="Running">Running</option>
                <option value="Cooking">Cooking</option>
                <option value="Reading">Reading</option>
                <option value="Writing (etc)">Writing (etc)</option>
              </select>
            </fieldset>

            {/* input-3 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Description</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                placeholder="Description"
                name="description"
                defaultValue={description}
              />
            </fieldset>

            {/* input-4 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Meeting Location</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                placeholder="Meeting Location"
                name="meetingLocation"
                defaultValue={meetingLocation}
              />
            </fieldset>

            {/* input-5 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Max Members</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                placeholder="Max Members "
                name="maxMembers"
                defaultValue={maxMembers}
              />
            </fieldset>

            {/* input-6 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label htmlFor="startDate" className="label">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="startDate"
                required
                min={new Date().toISOString().split("T")[0]}
                className="mt-1 block w-full focus:outline-none focus:bg-[#c9ddf6] rounded-box p-[10px] bg-white   focus:ring-blue-200"
                defaultValue={startDate}
              />
            </fieldset>

            {/* input-7 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Image URL</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                placeholder="Image URL"
                name="imageURL"
                defaultValue={imageURL}
              />
            </fieldset>

            {/* input-8 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">User Name </label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                value={user.displayName}
                readOnly
                name="userName"
              />
            </fieldset>

            {/* input-9 */}
            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">User Email</label>
              <input
                type="text"
                className="input focus:outline-none focus:bg-[#c9ddf6] w-full border-none rounded-box"
                value={user.email}
                readOnly
                name="userEmail"
              />
            </fieldset>

            <input
              className="btn rounded-box border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff] mt-[33px]"
              type="submit"
              value="Save change"
            />
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default UpdateGroup;
