// When served from the backend (same origin), /api resolves correctly.
// In dev mode the Vite proxy forwards /api to localhost:3001 automatically.
const BASE = '/api';

export function getToken() {
  return localStorage.getItem('spt_token');
}

export function setToken(token) {
  localStorage.setItem('spt_token', token);
}

export function clearToken() {
  localStorage.removeItem('spt_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  login: (username, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    }),

  health: () => request('/health'),

  history: {
    events: (limit = 100) => request(`/history/events?limit=${limit}`),
    console: (limit = 200) => request(`/history/console?limit=${limit}`)
  },

  config: {
    get: () => request('/config'),
    update: (data) =>
      request('/config', { method: 'PUT', body: JSON.stringify(data) })
  }
};
