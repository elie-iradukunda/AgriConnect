import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // Use the hook, NOT AuthContext

const Navbar = () => {
  const { user, logoutUser } = useAuth(); // rename logout to match context

  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between items-center">
      <div className="font-bold text-lg">🌾 AgriConnect</div>
      <div className="space-x-4 flex items-center">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/market" className="hover:underline">Market</Link>
        <Link to="/wallet" className="hover:underline">Wallet</Link>
        <Link to="/chat" className="hover:underline">Chat</Link>
        {user ? (
          <button 
            onClick={logoutUser} 
            className="bg-white text-green-700 px-3 py-1 rounded hover:bg-gray-100"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="bg-white text-green-700 px-3 py-1 rounded hover:bg-gray-100">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
