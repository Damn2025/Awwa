import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import OtpVerification from './components/OtpVerification';

// A wrapper to protect routes that require authentication.
const ProtectedRoute = ({ isAuthenticated }: { isAuthenticated: boolean }) => {
  if (!isAuthenticated) {
    // If not authenticated, redirect to the login page.
    return <Navigate to="/login" replace />;
  }
  // If authenticated, render the child routes.
  return <Outlet />;
};

function App() {
  const { isAuthenticated, currentUser, subordinates, login, logout, updateUserData } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        {/* In a real app, you'd have a state to manage OTP flow, but for routing this is a basic setup */}
        <Route path="/otp" element={<OtpVerification onVerify={() => true} onResend={() => {}} email={currentUser?.email || ''} />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route 
            path="/dashboard" 
            element={currentUser ? <Dashboard currentUser={currentUser} subordinates={subordinates} onLogout={logout} onUpdateData={updateUserData} /> : <Navigate to="/login" />} 
          />
        </Route>

        {/* Default route */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;