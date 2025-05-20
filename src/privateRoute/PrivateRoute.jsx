import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Loading from "../pages/Loading";
import { useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const {user, loading } = useContext(AuthContext);
  const location = useLocation()
  console.log(location);

  if (loading) {
    return <Loading />;
  }
//   if(!user){
// return 
//   }
  return children;
};

export default PrivateRoute;
