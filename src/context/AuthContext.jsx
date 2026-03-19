import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = 'http://localhost:4000';

// custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedSessionId = localStorage.getItem('sessionId');
    if (storedSessionId) {
      // Verify session exists in db.json
      axios.get(`${API_URL}/sessions/${storedSessionId}`)
        .then(res => {
          setUser({ name: res.data.name });
          setSessionId(storedSessionId);
        })
        .catch(() => {
          // Session not found, clear localStorage
          localStorage.removeItem('sessionId');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (name) => {
    try {
      // Create session in db.json
      const response = await axios.post(`${API_URL}/sessions`, {
        name,
        loginTime: new Date().toISOString()
      });
      
      const newSessionId = response.data.id;
      setUser({ name });
      setSessionId(newSessionId);
      
      // Store session ID in localStorage
      localStorage.setItem('sessionId', newSessionId);
      
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      if (sessionId) {
        // Delete session from db.json
        await axios.delete(`${API_URL}/sessions/${sessionId}`);
      }
      
      setUser(null);
      setSessionId(null);
      localStorage.removeItem('sessionId');
      
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      return false;
    }
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
