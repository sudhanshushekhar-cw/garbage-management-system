import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Auth Components
import LoginUser from './components/auth/LoginUser';
import RegisterUser from './components/auth/RegisterUser';
import LoginCollector from './components/auth/LoginCollector';
import RegisterCollector from './components/auth/RegisterCollector';
import LoginAdmin from './components/auth/LoginAdmin';
import RegisterAdmin from './components/auth/RegisterAdmin';

// User Components
import UserDashboard from './components/user/UserDashboard';

// Collector Components
import CollectorDashboard from './components/collector/CollectorDashboard';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login-user" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login-user" replace />} />
          
          {/* Auth Routes */}
          <Route path="/login-user" element={<LoginUser />} />
          <Route path="/register-user" element={<RegisterUser />} />
          <Route path="/login-collector" element={<LoginCollector />} />
          <Route path="/register-collector" element={<RegisterCollector />} />
          <Route path="/login-admin" element={<LoginAdmin />} />
          <Route path="/register-admin" element={<RegisterAdmin />} />

          {/* User Routes */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Collector Routes */}
          <Route
            path="/collector/dashboard"
            element={
              <ProtectedRoute allowedRoles={['collector']}>
                <CollectorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

