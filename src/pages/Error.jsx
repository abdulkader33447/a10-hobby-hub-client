import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router";

const Error = () => {
  const { user } = useContext(AuthContext);
  return (
    <div>
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
        {user ? (
          <p className="mt-4">
            Sorry,{" "}
            <span className="text-lg font-semibold">{user.displayName}</span>,
            the page you're looking for doesn't exist.
          </p>
        ) : (
          <p className="mt-4">You seem lost. Please go back to the homepage.</p>
        )}
        <button>
          <Link
            to="/"
            className="btn my-10 border-none shadow-none hover:bg-[#c9ddf6] bg-[#b4d4ff]"
          >
            Go to Home
          </Link>
        </button>
      </div>
    </div>
  );
};

export default Error;
