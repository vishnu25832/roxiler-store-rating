import { Routes, Route, Navigate } from 'react-router-dom';

import Login from '../pages/Login';
import Signup from '../pages/Signup';
import AdminDashboard from '../pages/AdminDashboard';
import OwnerDashboard from '../pages/OwnerDashboard';
import UserStores from '../pages/UserStores';

import { useAuth } from '../context/useAuth';

function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Root redirect */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate
              to={
                user.role === 'ADMIN'
                  ? '/admin/dashboard'
                  : user.role === 'STORE_OWNER'
                    ? '/owner/dashboard'
                    : '/user/stores'
              }
              replace
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Admin */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute roles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Store Owner */}
      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute roles={['STORE_OWNER']}>
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Normal User */}
      <Route
        path="/user/stores"
        element={
          <ProtectedRoute roles={['NORMAL_USER']}>
            <UserStores />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
