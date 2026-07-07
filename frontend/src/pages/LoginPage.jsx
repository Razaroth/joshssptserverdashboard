import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { api } from '../lib/api';

export default function LoginPage() {
  const { onLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login(username, password);
      onLogin(data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: '#060b10' }}
    >
      {/* Decorative rings */}
      <div className="absolute pointer-events-none" style={{ opacity: 0.04 }}>
        {[300, 220, 140].map((s) => (
          <div
            key={s}
            className="absolute rounded-full border border-usec-primary"
            style={{
              width: s, height: s,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm px-4"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-display font-black tracking-widest text-glow-usec"
            style={{ color: '#4fd1ff' }}
          >
            SPT DASHBOARD
          </h1>
          <p className="text-xs font-mono tracking-widest text-gray-600 mt-1">
            LIVE SERVER MONITOR
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-xl p-8"
          style={{
            background: '#0d1117',
            border: '1px solid #1e2a3a',
            boxShadow: '0 0 60px rgba(79,209,255,0.05)'
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field
              label="USERNAME"
              type="text"
              value={username}
              onChange={setUsername}
              autoComplete="username"
            />
            <Field
              label="PASSWORD"
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
            />

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-mono text-red-400 text-center"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded font-mono font-bold text-sm tracking-widest transition-all"
              style={{
                background: 'rgba(79,209,255,0.1)',
                border: '1px solid rgba(79,209,255,0.35)',
                color: '#4fd1ff',
                opacity: loading ? 0.55 : 1,
                boxShadow: loading ? 'none' : '0 0 20px rgba(79,209,255,0.12)'
              }}
            >
              {loading ? 'AUTHENTICATING...' : 'ACCESS DASHBOARD'}
            </button>
          </form>
        </div>

        <p className="text-center mt-4 text-xs font-mono text-gray-700">
          SPT Live Dashboard v1.0
        </p>
      </motion.div>
    </div>
  );
}

function Field({ label, type, value, onChange, autoComplete }) {
  return (
    <div>
      <label className="block text-xs font-mono text-gray-500 mb-1 tracking-widest">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        required
        className="w-full px-3 py-2 rounded text-sm font-mono text-gray-200"
        style={{
          background: '#080d12',
          border: '1px solid #1e2a3a',
          outline: 'none'
        }}
        onFocus={(e) => (e.target.style.borderColor = 'rgba(79,209,255,0.5)')}
        onBlur={(e) => (e.target.style.borderColor = '#1e2a3a')}
      />
    </div>
  );
}
