# JARVIS AI Dashboard

## Overview

**JARVIS (Just A Rather Very Intelligent System)** is a futuristic, glass‑morphic web dashboard that brings together twelve specialist AI agents in a single, premium interface. The dashboard runs entirely in the browser and talks to a lightweight **Node.js + Express + SQLite** backend for persistent todo lists, habit tracking, and chat history.

![Dashboard preview](file:///C:/Users/Acer/OneDrive/Desktop/jarvis2.0/assets/dashboard_preview.png)

## Features

- **Voice‑ready system prompt** – see `voice_prompt.txt`.
- **Command Center** – natural‑language chat with multi‑agent orchestration.
- **Productivity suite** – persistent to‑do list, habit tracker, and habit toggling.
- **Dynamic collaboration graph** – visual pipeline of active agents.
- **Glass‑morphic UI** – vibrant neon colors, smooth micro‑animations, and a responsive layout.
- **Backend API** – `GET /api/todos`, `POST /api/todos`, `PUT /api/todos/:id`, `DELETE /api/todos/:id`, `GET /api/habits`, `POST /api/habits/toggle`, `GET /api/chat`, `POST /api/chat`.
- **Open‑source** – MIT licensed, ready for GitHub publishing.

## Getting Started

### Prerequisites

- **Node.js** (v20 or later) and **npm**.
- A modern browser (Edge, Chrome, or Firefox) for the front‑end.

### Installation

```bash
# Clone the repository
git clone https://github.com/<your‑username>/jarvis2.0.git
cd jarvis2.0

# Install backend dependencies
npm install   # runs in ./backend (see package.json)

# Create a .env file (optional) – the defaults are fine for local dev
cp backend/.env.example backend/.env
```

### Running the Application

```bash
# Start the backend server (will listen on http://localhost:5000)
npm start   # runs "node server.js" in ./backend
```

Open `index.html` in your browser (or serve the folder with any static server, e.g. `npx serve`). The UI will automatically connect to the backend and load your persisted data.

## Deployment

The front‑end consists of static files (`index.html`, `app.js`, `styles.css`) and can be published to **GitHub Pages**, **Vercel**, or any static‑hosting service. The backend can be deployed to **Render**, **Railway**, **Heroku**, or any Node‑compatible cloud.

### Example: Deploy backend to Render

1. Create a new **Web Service** on Render and connect your repository.
2. Set the **Build Command** to `npm install` and the **Start Command** to `npm start`.
3. Add an environment variable `PORT` if you want a custom port (default is 5000).
4. Update the `API_BASE` constant in `app.js` to point to the deployed URL, e.g. `https://my‑jarvis-backend.onrender.com/api`.

### GitHub Pages for the Front‑end

1. In the repository settings, enable **GitHub Pages** and set the source to the `main` branch root.
2. The static files will be served at `https://<your‑username>.github.io/jarvis2.0/`.
3. Remember to point `API_BASE` to the live backend URL.

## License

This project is licensed under the **MIT License** – see the `LICENSE` file for details.

## Contributing

Contributions are welcome! Please fork the repo, create a feature branch, and submit a pull request. Follow the existing code style and make sure all changes pass linting.

## Author

Antigravity – an advanced AI coding assistant.
