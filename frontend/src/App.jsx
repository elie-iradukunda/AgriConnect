// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Market from './pages/Market.jsx';
import Listings from './pages/Listings.jsx';
import Chat from './pages/Chat.jsx';
import Cart from './pages/Cart.jsx';
import LandingPage from './pages/LandingPage.jsx';

import Wallet from './pages/Wallet.jsx';
import CoopDashboard from './pages/CoopDashboard.jsx';
import AuthScreen from './pages/AuthScreen.jsx';
import Navbar from './components/Navbar.jsx';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user')); // Get user from localStorage
  return user ? children : <Navigate to="/auth" />;
};

// Role-based redirect after login
const RoleRedirect = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/auth" />;
  switch (user.role) {
    case 'farmer':
      return <Navigate to="/" />;
    case 'buyer':
      return <Navigate to="/market" />;
    case 'coop':
      return <Navigate to="/coop" />;
    case 'admin':
      return <Navigate to="/dashboard-admin" />;
    default:
      return <Navigate to="/auth" />;
  }
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>

        <Route path="/" element={<LandingPage />} />
        {/* Public Route: Login/Register */}
        <Route path="/auth" element={<AuthScreen />} />

        {/* Role redirect after login */}
        <Route path="/redirect" element={<RoleRedirect />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/market" element={<ProtectedRoute><Market /></ProtectedRoute>} />
        <Route path="/listings/:id" element={<ProtectedRoute><Listings /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
        <Route path="/coop" element={<ProtectedRoute><CoopDashboard /></ProtectedRoute>} />
        {/* Add more routes for admin if needed */}
        <Route path="*" element={<Navigate to="/auth" />} />
      </Routes>
    </Router>
  );
}

export default App;
