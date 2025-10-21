import React, { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(); // ✅ empty default

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const loginUser = async (email, password) => {
    setAuthLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setAuthLoading(false);

    if (email === 'test@agriconnect.com' && password === 'password') {
      setUser({ uid: '123', email, name: 'Test User', role: 'farmer' });
      return { success: true, message: 'Logged in!' };
    } else {
      return { success: false, message: 'Invalid credentials' };
    }
  };

  const registerUser = async ({ name, email, password, role }) => {
    setAuthLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setAuthLoading(false);

    const uid = Math.random().toString(36).substring(2, 9);
    setUser({ uid, name, email, role });
    return { success: true, message: 'Registered!' };
  };

  const logoutUser = () => setUser(null);

  // ✅ Always pass a value object to the provider
  return (
    <AuthContext.Provider
      value={{ user, authLoading, loginUser, registerUser, logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;