import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import LayoutRoot from "./components/LayoutRoot";
import HomePage from "./components/HomePage";
import UserDetail from "./components/UserDetail";
import UserForm from "./components/UserForm";
import SignIn from "./components/SignIn";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <LayoutRoot>
              <HomePage />
            </LayoutRoot>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <LayoutRoot>
              <HomePage />
            </LayoutRoot>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users/new"
        element={
          <ProtectedRoute>
            <LayoutRoot>
              <UserForm />
            </LayoutRoot>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users/:id"
        element={
          <ProtectedRoute>
            <LayoutRoot>
              <UserDetail />
            </LayoutRoot>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users/:id/edit"
        element={
          <ProtectedRoute>
            <LayoutRoot>
              <UserForm />
            </LayoutRoot>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
