# SPT Live Dashboard

A real-time tactical web dashboard for monitoring your SPT (Single Player Tarkov) home server.

## Features

- **Live console streaming** — server output in real time, color-coded by severity
- **Structured event feed** — player logins, errors, warnings, raid/boss events
- **Animated spotlight** — faction-themed player login cards with soldier portraits and glow effects
- **System health panel** — CPU, RAM, uptime at a glance
- **OBS overlay mode** — transparent `/overlay` route for streaming
- **Remote access ready** — built for Tailscale home-network tunneling

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- Your SPT server installed and writing logs to a file

### 2. Run the setup wizard (sets credentials + log path)
```bash
cd backend
npm install
node scripts/setup.js
```
Follow the prompts to set your admin username, password, and SPT log file path.

### 3. Start the backend
```bash
cd backend
npm start
```
Backend runs on **http://localhost:3001**

### 4. Start the frontend
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** and log in.

---

## Remote Access via Tailscale (Recommended)

1. Install [Tailscale](https://tailscale.com) on both your server PC and your laptop
2. Sign in on both devices — they join the same private mesh network
3. On your server, get its Tailscale IP: `tailscale ip -4`
4. Create `frontend/.env` with:
   ```
   VITE_BACKEND_URL=http://<your-tailscale-ip>:3001
   ```
5. In `backend/.env`, add your Tailscale IP to `ALLOWED_ORIGINS`:
   ```
   ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173,http://<tailscale-ip>:5173
   ```
6. From your laptop, run `npm run dev` in the frontend — it now connects to your home server over Tailscale

---

## OBS Overlay

1. Open OBS → Add Browser Source
2. URL: `http://localhost:5173/overlay` (or your Tailscale URL)
3. Enable **"Allow transparency"** in the browser source settings
4. The overlay shows only major animated events (player login, boss spawn, etc.) on a transparent background

---

## Configuring the SPT Log Path

SPT server logs are typically at:
```
C:\SPT\user\logs\server.log
```
Set this in `backend/.env`:
```
SPT_LOG_PATH=C:\SPT\user\logs\server.log
```
Or update it live in the dashboard Settings panel.

---

## Customizing Log Patterns

Edit `backend/src/parsers/rules.js` to add or tune regex patterns for your SPT version's specific log format. Each rule maps a line pattern → structured event type.

## Adding Custom Soldier Images

Replace files in `frontend/src/assets/characters/`:
- `default-usec.svg` — USEC faction portrait (cyan theme)
- `default-bear.svg` — BEAR faction portrait (red theme)
- `default-scav.svg` — SCAV portrait (yellow theme)

Any image format works — just update the `image` path in `frontend/src/lib/themeMap.js`.

---

## Project Structure

```
joshssptserverdashboard/
├── backend/
│   ├── scripts/setup.js        # First-run credential setup
│   └── src/
│       ├── index.js             # Entry point
│       ├── app.js               # Express app
│       ├── socket.js            # Socket.IO setup
│       ├── auth/                # JWT auth middleware
│       ├── config/              # Config store
│       ├── parsers/             # SPT log → structured events
│       ├── routes/              # REST API routes
│       ├── services/            # Event bus, history, system monitor
│       ├── utils/               # Logger
│       └── watchers/            # Log file watcher
└── frontend/
    └── src/
        ├── App.jsx              # Router + auth context
        ├── context/             # AuthContext
        ├── hooks/               # Socket, event feed, spotlight queue
        ├── lib/                 # API client, theme/visual maps
        ├── pages/               # Login, Dashboard, Overlay
        ├── components/          # TopBar, HealthPanel, EventFeed, etc.
        │   └── spotlight/       # PlayerLoginCard animation
        ├── assets/characters/   # Soldier SVG portraits
        └── styles/              # Global CSS + animations
```

---

## Security Notes

- Never expose port 3001 to the public internet without HTTPS + auth in front
- Use Tailscale for remote access — it creates an encrypted private tunnel, no port forwarding needed
- The dashboard is **read-only by default** — no server control commands are exposed
- JWT tokens expire after 24 hours; re-login required
