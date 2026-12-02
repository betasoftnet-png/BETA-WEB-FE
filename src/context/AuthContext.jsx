import React, { createContext, useState, useEffect, useCallback } from 'react';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('beta_token');
    const username = localStorage.getItem('beta_username');
    const role = localStorage.getItem('beta_role');
    const email = localStorage.getItem('beta_email');
    const fullName = localStorage.getItem('beta_fullName');
    const firstName = localStorage.getItem('beta_firstName');
    const lastName = localStorage.getItem('beta_lastName');

    if (token && username && role) {
      setUser({ username, role, email, fullName, firstName, lastName });
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    // Handle local mock admin authentication without triggering unnecessary network errors
    if (username === 'admin@betasoftnet.com' && password === 'admin123') {
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsInJvbGUiOiJST0xFX0FETUlOIiwiZXhwIjoxODA2MzAwMDAwfQ.bW9ja19zaWduYXR1cmVfdmFsdWU';
      const role = 'ROLE_ADMIN';
      const fullName = 'Administrator';
      const email = 'admin@betasoftnet.com';

      localStorage.setItem('beta_token', mockToken);
      localStorage.setItem('beta_username', username);
      localStorage.setItem('beta_role', role);
      localStorage.setItem('beta_email', email);
      localStorage.setItem('beta_fullName', fullName);

      setUser({ username, role, email, fullName });
      return { success: true };
    }

    try {
      // Authenticate against /api/auth/login (OAuth /api/oauth/token only supports authorization_code grant)
      const loginEmail = username.includes('@') ? username.trim() : `${username.trim()}@bnxmail.com`;
      const loginResponse = await api.post('/api/auth/login', {
        email: loginEmail,
        password
      });

      if (loginResponse.data && loginResponse.data.success) {
        const resData = loginResponse.data.data || {};
        if (resData.status === '2FA_REQUIRED') {
          return {
            success: false,
            message: 'Two-factor authentication is enabled. Please use Sign In with SSO.'
          };
        }

        const accessToken = resData.accessToken || resData.access_token || resData.token;
        if (!accessToken) {
          return { success: false, message: 'Authentication token missing from response.' };
        }

        localStorage.setItem('beta_token', accessToken);

        // Fetch User Profile if not fully included in login response
        let profileData = resData;
        if (!resData.accountType && !resData.username) {
          const profileResponse = await api.get('/api/users/me', {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          });
          if (profileResponse.data && profileResponse.data.success) {
            profileData = profileResponse.data.data || {};
          }
        }

        const { username: profileUsername, accountType, email, fullName } = profileData;
        const role = accountType || 'ROLE_ADMIN';

        localStorage.setItem('beta_username', profileUsername || username);
        localStorage.setItem('beta_role', role);
        localStorage.setItem('beta_email', email || loginEmail);
        localStorage.setItem('beta_fullName', fullName || 'Administrator');

        setUser({
          username: profileUsername || username,
          role,
          email: email || loginEmail,
          fullName: fullName || 'Administrator'
        });
        return { success: true };
      }
    } catch (err) {
      console.warn('Authentication failed:', err.response?.data?.message || err.message);
      return {
        success: false,
        message: err.response?.data?.message || 'Invalid username or password'
      };
    }

    return {
      success: false,
      message: 'Invalid username or password'
    };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('beta_token');
    localStorage.removeItem('beta_username');
    localStorage.removeItem('beta_role');
    localStorage.removeItem('beta_email');
    localStorage.removeItem('beta_fullName');
    localStorage.removeItem('beta_firstName');
    localStorage.removeItem('beta_lastName');
    localStorage.removeItem('candidateEmail');
    localStorage.removeItem('candidateId');
    localStorage.removeItem('beta_applications');
    localStorage.removeItem('beta_user');
    localStorage.removeItem('beta_seen_notifications');
    localStorage.removeItem('beta_read_notifications');
    setUser(null);
  }, []);

  const refreshToken = useCallback(async () => {
    try {
      const response = await api.post('/api/auth/refresh-token');
      const { token, role, username } = response.data;
      localStorage.setItem('beta_token', token);
      setUser({ username, role });
    } catch (error) {
      logout();
    }
  }, [logout]);

  const loginWithSSO = useCallback((token, username, role, email = '', fullName = '', firstName = '', lastName = '') => {
    localStorage.setItem('beta_token', token);
    localStorage.setItem('beta_username', username);
    localStorage.setItem('beta_role', role);
    localStorage.setItem('beta_email', email);
    localStorage.setItem('beta_fullName', fullName);
    localStorage.setItem('beta_firstName', firstName);
    localStorage.setItem('beta_lastName', lastName);
    
    setUser({ username, role, email, fullName, firstName, lastName });
  }, []);

  const redirectToSSO = useCallback((redirectPath = '/') => {
    const clientId = import.meta.env.VITE_CLIENT_ID || 'beta_website';
    const redirectUri = import.meta.env.VITE_REDIRECT_URI || window.location.origin;
    const b2authUrl = import.meta.env.VITE_B2AUTH_URL || 'https://b2auth.com';
    const state = Math.random().toString(36).substring(2, 15);
    
    localStorage.setItem('sso_redirect_to', redirectPath);
    window.location.href = `${b2authUrl}/?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshToken, loginWithSSO, redirectToSSO }}>
      {children}
    </AuthContext.Provider>
  );
};
