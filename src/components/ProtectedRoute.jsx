import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  // Jika belum login (tidak ada token), tendang kembali ke halaman login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Jika sudah login tapi role-nya tidak diizinkan masuk ke halaman ini, tendang ke halaman awal
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    alert('Anda tidak memiliki hak akses untuk masuk ke halaman ini!');
    return <Navigate to="/" replace />;
  }

  // Jika aman, izinkan masuk ke halaman dashboard
  return children;
};

export default ProtectedRoute;