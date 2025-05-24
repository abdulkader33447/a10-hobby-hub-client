import React, { useContext } from "react";
import "./Navbar.css";
import logo from "../assets/image.jpg";
import { Link } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import { auth } from "../firebase/firebase.init";

const Navbar = () => {
  const { user, logOutUser } = useContext(AuthContext);
  // console.log(user);

  const handleLogOut = () => {
    logOutUser(auth)
      .then(() => {
        console.log("sign out");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <div className="navbar mb-10 sm:px-10 bg-[#EEF5FF] shadow-sm">
        <div className="navbar-start">
          <div className="dropdown ">
            <div tabIndex={0} role="button" className="mr-2  lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm bg-[#EEF5FF] dropdown-content rounded-box z-1 mt-3 w-28 p-2 shadow"
            >
              <li>
                <Link className="hover:bg-[#EEF5FF] hover:underline " to="/">
                  Home
                </Link>
              </li>
              {!user && (
                <li>
                  <Link
                    className="hover:bg-[#EEF5FF] hover:underline "
                    to="/login"
                  >
                    LogIn
                  </Link>
                </li>
              )}
              <li>
                <Link
                  className="hover:bg-[#EEF5FF] hover:underline "
                  to="/all-group"
                >
                  All Groups
                </Link>
              </li>
              {user && (
                <li>
                  <Link
                    className="hover:bg-[#EEF5FF] hover:underline "
                    to="/create-group"
                  >
                    Create Group
                  </Link>
                </li>
              )}
              <li>
                <Link
                  className="hover:bg-[#EEF5FF] hover:underline "
                  to="/myGroups"
                >
                  My Groups
                </Link>
              </li>
            </ul>
          </div>
          <Link to="/">
            <img className=" size-10 rounded-lg " src={logo} alt="" />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link className="hover:bg-[#EEF5FF] hover:underline " to="/">
                Home
              </Link>
            </li>
            {!user && (
              <li>
                <Link
                  className="hover:bg-[#EEF5FF] hover:underline "
                  to="/login"
                >
                  LogIn
                </Link>
              </li>
            )}
            <li>
              <Link
                className="hover:bg-[#EEF5FF] hover:underline "
                to="/all-group"
              >
                All Groups
              </Link>
            </li>
            <li>
              <Link
                className="hover:bg-[#EEF5FF] hover:underline  "
                to="/create-group"
              >
                Create Group
              </Link>
            </li>
            <li>
              <Link
                className="hover:bg-[#EEF5FF] hover:underline "
                to="/myGroups"
              >
                My Groups
              </Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <>
              <Link
                className="tooltip tooltip-bottom"
                data-tip={user?.displayName}
              >
                {user?.photoURL ? (
                  <img
                    className="size-10 sm:mr-4 mr-2 rounded-full "
                    src={user?.photoURL}
                  />
                ) : (
                  <FaUserCircle className=" text-[#b4d4ff] sm:mr-4 mr-2 size-10 rounded-full" />
                )}
              </Link>
              <Link
                onClick={handleLogOut}
                className="btn border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff] text-[#000000]"
              >
                Log Out
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff] text-[#000000]"
              >
                Log In
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
