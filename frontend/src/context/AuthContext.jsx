import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  // Safely grab the token, ensuring we don't store raw string "null" or "undefined" values
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem('token');
    return (savedToken && savedToken !== 'null' && savedToken !== 'undefined') ? savedToken : '';
  });

  const [following, setFollowing] = useState([]);

  useEffect(() => {
    // Strictly validate that the token is real and contains characters before making the API call
    if (token && token !== 'null' && token !== 'undefined' && token.trim() !== '') {
      axios.get('https://socialapp-7xpb.onrender.com/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        setUser(res.data);
        setFollowing(res.data.following || []);
      })
      .catch((err) => {
        console.error("Profile check failed, logging out:", err.message);
        logout(); // Wipes local storage if token expired
      });
    } else {
      // Clear out the user state if no valid token exists
      setUser(null);
      setFollowing([]);
    }
  }, [token]);

  const login = (userData, userToken) => {
    if (userToken) {
      setUser(userData);
      setToken(userToken);
      setFollowing(userData.following || []);
      localStorage.setItem('token', userToken);
    }
  };

  const logout = () => {
    setUser(null);
    setToken('');
    setFollowing([]);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, following, setFollowing, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};