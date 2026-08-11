import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HostRoute({ children }) {
  const { user, isHost } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!isHost) return <Navigate to="/" replace />;
  return children;
}
