import React from "react";
import { Navigate } from "react-router-dom";
import { isUserLoggedIn } from "../../Utility/auth.util";


const ProtectedRoutes = ({ children }) => {
  

  // If no user or no token → Redirect to login
  if (!isUserLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, allow access to the route
  return children;
};

export default ProtectedRoutes;
