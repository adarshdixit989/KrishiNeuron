import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('krishineuron_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signup = (name, email, password) => {
    // Get existing users
    const users = JSON.parse(localStorage.getItem('krishineuron_users') || '[]');

    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In a real app, this should be hashed
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('krishineuron_users', JSON.stringify(users));

    // Auto-login after signup
    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(sessionUser);
    localStorage.setItem('krishineuron_user', JSON.stringify(sessionUser));

    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('krishineuron_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      return { success: false, message: 'Invalid email or password.' };
    }

    const sessionUser = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
    setUser(sessionUser);
    localStorage.setItem('krishineuron_user', JSON.stringify(sessionUser));

    return { success: true };
  };

  // Google Sign-In handler
  const loginWithGoogle = useCallback((credentialResponse) => {
    try {
      // Decode the JWT token from Google
      const token = credentialResponse.credential;
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64).split('').map(c =>
          '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        ).join('')
      );
      const decoded = JSON.parse(jsonPayload);

      const googleUser = {
        id: decoded.sub,
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        provider: 'google'
      };

      setUser(googleUser);
      localStorage.setItem('krishineuron_user', JSON.stringify(googleUser));

      return { success: true };
    } catch (err) {
      console.error('Google login error:', err);
      return { success: false, message: 'Google sign-in failed. Please try again.' };
    }
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('krishineuron_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loginWithGoogle, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

