import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function GuestRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="d-flex vh-100 justify-content-center align-items-center"><div className="spinner-border text-primary" role="status"></div></div>;

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
