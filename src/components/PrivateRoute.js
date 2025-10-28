import React from 'react';
import {Navigate, Outlet} from 'react-router-dom';

// ye check karega
const PrivateRoute = ()=>{
  //ye local storage se data check karega ki login hai ya nahin
  const auth = localStorage.getItem('e-commUser');
  // agar auth main value nahin hai to redirect kar dega
  return auth?<Outlet/>:<Navigate to='/signup'/>
}

export default PrivateRoute;
  