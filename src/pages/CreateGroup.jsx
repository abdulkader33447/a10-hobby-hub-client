import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import Swal from "sweetalert2";

const CreateGroup = () => {
  const handleCreateGroup = (e) => {
    e.preventDefault();
    // console.log('after submit');

    const form = e.target;
    const formData = new FormData(form);
    const newGroup = Object.fromEntries(formData.entries());
    // console.log(newGroup);

    // send group data to the db
    fetch("http://localhost:3000/group", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newGroup),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Group created successfully!",
            icon: "success",
            draggable: true,
            timer: 2000,
          });
        }

        console.log("after creating group to db", data);
      });
  };
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-288px)] sm:w-10/12 mx-auto p-2 mb-15">
        <h1 className="text-center sm:text-5xl text-2xl font-semibold py-5">
          Create a group
        </h1>
        <form
          onSubmit={handleCreateGroup}
          className="fieldset bg-[#EEF5FF] border-base-300 rounded-box w-full mx-auto border p-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <fieldset className="fieldset  rounded-box  p-2">
              <label className="label ">Group Name</label>
              <input
                type="text"
                className="input w-full border-none outline-0 rounded-box"
                placeholder="Enter group name"
                name="groupName"
              />
            </fieldset>

            <fieldset className="fieldset rounded-box p-2">
              <label className="label ">Hobby Category </label>
              <select
                name="hobbyCategory"
                id=""
                className="outline-none bg-white p-[10px] rounded-box"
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

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Description</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="Description"
                name="description"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Meeting Location</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="Meeting Location"
                name="meetingLocation"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Max Members</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="Max Members "
                name="maxMembers"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Start Date</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="Start Date"
                name="startDate"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">Image URL</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="Image URL"
                name="imageURL"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">User Name </label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="User Name"
                name="userName"
              />
            </fieldset>

            <fieldset className="fieldset  rounded-box p-2">
              <label className="label ">User Email</label>
              <input
                type="text"
                className="input w-full border-none rounded-box"
                placeholder="User Email"
                name="userEmail"
              />
            </fieldset>

            <input
              className="btn rounded-box border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff] mt-[33px]"
              type="submit"
            />
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default CreateGroup;
