import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ allowedRoles = null, children }) => {
  const { user, loading } = useAuth();

  //  console.log("🚦 Allowed Roles:", allowedRoles);
  // console.log("👤 Current User Role:", user?.role);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If allowedRoles are provided, check role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // ✅ If no allowedRoles, just check user is logged in
  return children;
};

export default ProtectedRoute;
