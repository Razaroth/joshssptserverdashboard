import React, { useState, useCallback, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { getToken, setToken as saveToken, clearToken } from './lib/api';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import OverlayPage from './pages/OverlayPage';

function RequireAuth({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [token, setToken] = useState(() => getToken());
  const [username, setUsername] = useState(() => {
    const t = getToken();
    if (!t) return null;
    try {
      return JSON.parse(atob(t.split('.')[1])).username || null;
    } catch {
      return null;
    }
  });

  const onLogin = useCallback((t) => {
    saveToken(t);
    setToken(t);
    try {
      setUsername(JSON.parse(atob(t.split('.')[1])).username || null);
    } catch {
      setUsername(null);
    }
  }, []);

  const onLogout = useCallback(() => {
    clearToken();
    setToken(null);
    setUsername(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, username, onLogin, onLogout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardPage />
              </RequireAuth>
            }
          />
          {/* Overlay requires its own auth check via stored token */}
          <Route path="/overlay" element={<OverlayPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
