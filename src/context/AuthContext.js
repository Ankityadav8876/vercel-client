import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:5000';
// Add CORS headers and timeout settings
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.timeout = 10000; // 10 seconds timeout

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // In a real app, you'd verify the token with your backend
          // For now, we'll just assume the token is valid and decode it
          // Or fetch user data if needed
          const res = await axios.get('/api/users/profile', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setUser(res.data);
        } catch (error) {
          console.error('Error loading user:', error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/users/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setUser(res.data);
      return true;
    } catch (error) {
      console.error('Login failed:', error.response ? error.response.data : error.message);
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      // Check if server is reachable first
      await axios.get('/');
      
      const res = await axios.post('/api/users', { name, email, password });
      if (res.data && res.data.token) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data);
        return { success: true };
      } else {
        console.error('Registration failed: No token received');
        return { success: false, error: 'No token received from server' };
      }
    } catch (error) {
      console.error('Registration failed:', error);
      
      // Handle network errors specifically
      if (error.message === 'Network Error') {
        return { 
          success: false, 
          error: 'Cannot connect to server. Please check if the server is running and try again.' 
        };
      }
      
      const message = error.response?.data?.message || 'Something went wrong';
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);