// src/components/AuthRoute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const AuthRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const location = useLocation();

  // If user is logged in and tries to visit login/signup → redirect to dashboard
  if (token && (location.pathname === '/login' || location.pathname === '/signup')) {
    return <Navigate to="/dashboard" replace />;
  }

  // If user is NOT logged in and tries to visit dashboard → redirect to login
  if (!token && location.pathname === '/dashboard') {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, allow access
  return children;
};

export default AuthRoute;
