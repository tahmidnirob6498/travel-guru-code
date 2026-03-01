import React, { use } from 'react';
import AuthContext from '../component/createContext';
import { Navigate, useLocation } from 'react-router-dom';
import Loading from '../component/Loading';

const PrivateRoute = ({children}) => {
    const location=useLocation()
   const {user,loading}=use(AuthContext) 
   if(loading){
      return <Loading></Loading>
   }
   if(user){
    return children
   }
   else{
   return <Navigate  state={location.pathname} to='/login'></Navigate>
    
   }
};

export default PrivateRoute;