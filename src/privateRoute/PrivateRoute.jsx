import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loading from '../pages/Loading';

const PrivateRoute = ({children}) => {
  const {user,loading} =useContext(AuthContext)
  // console.log(user);
  const location = useLocation()
  // console.log(loading);

  if(loading){
    return <Loading/>
  }

  if(!user){

    return <Navigate state={location.pathname} to="/login"></Navigate>;
  }
  return children;

};

export default PrivateRoute;