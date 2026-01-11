'use client';

import React, { useState, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../api/axios-instance';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const refresh = async () => {
      try {
        const res = await api.post('/auth/refresh');
        setAccessToken(res.data.accessToken);
      } catch (err) {
        console.error('Refresh failed:', err);
        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    };
    refresh();
  }, []);

  const login = (token: string) => {
    setAccessToken(token);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setAccessToken(null);
    }
  };

  return (
    <AuthContext.Provider value={{ accessToken, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
