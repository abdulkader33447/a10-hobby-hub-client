import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Loading from '../pages/Loading';

const PrivateRoute = ({children}) => {
  const {loading} =useContext(AuthContext)

  if(loading){
    return <Loading/>
  }
  return (
    <div>
      
    </div>
  );
};

export default PrivateRoute;