# Docker Learning Project - My App

A full-stack learning project demonstrating **Docker & Docker Compose** with a **React (Vite + TailwindCSS) frontend** and **Node.js (Express) backend**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

---

## Project Overview

This is a learning project that demonstrates containerized full-stack development with Docker. It features:

- **Frontend**: React 19 with Vite, TailwindCSS, and ESLint
- **Backend**: Express 5 server with CORS support
- **Containerization**: Docker + Docker Compose for orchestration
- **Hot Reload**: Live code sync with volume mounts
- **Networking**: Container-to-container communication

---

## Project Structure

```js
my-app/
├── backend/
│ ├── index.js # Express server entry point
│ ├── package.json # Backend dependencies
│ ├── Dockerfile # Backend container config
│ └── node_modules/ # Dependencies (in container)
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx # Main React component
│ │ ├── App.css # Styles
│ │ ├── main.jsx # React entry point
│ │ ├── index.css # Global styles
│ │ └── assets/ # Static assets
│ ├── public/ # Static files
│ ├── index.html # HTML template
│ ├── package.json # Frontend dependencies
│ ├── vite.config.js # Vite configuration
│ ├── eslint.config.js # ESLint configuration
│ ├── Dockerfile # Frontend container config
│ ├── .env # Environment variables (local dev)
│ └── node_modules/ # Dependencies (in container)
│
├── docker-compose.yml # Multi-container orchestration
└── README.md # This file
```

## Requirements

### For Docker-based Development (Recommended)
- **Docker** (v20.0+)
- **Docker Compose** (v2.0+)

### For Local Development (Optional)
- **Node.js** (v18+)
- **npm** (v9+)

---

## Quick Start

### 1. Start the Application

```bash
docker compose up --build
```

This command will:

- Build both frontend and backend Docker images

- Start backend container on http://localhost:5000

- Start frontend container on http://localhost:5173

- Enable hot reload for both services

### 2. Access the Application

- Frontend: Open your browser to http://localhost:5173

- Backend API: http://localhost:5000/api/health

### 3. Stop the Application

```bash
docker compose down
```


## Architecture

### Container Communication

```js
┌─────────────────────────────────────────────┐
│         Docker Compose Network              │
│  (Automatic bridge network created)         │
│                                             │
│  ┌──────────────┐    ┌──────────────┐       │
│  │   Frontend   │    │   Backend    │       │
│  │   :5173      │--->│   :5000      │       │
│  │  (Vite Dev)  │    │ (Express)    │       │
│  └──────────────┘    └──────────────┘       │
│        ↓                    ↓               │
│   Port 5173            Port 5000            │
│   (Host)               (Host)               │
└─────────────────────────────────────────────┘
```

### Volume Mounts

- ./backend:/app - Syncs backend code into container

- ./frontend:/app - Syncs frontend code into container

- /app/node_modules - Keeps dependencies isolated in container

This enables hot reload: change code locally, see changes instantly in container.

### Author

✍️ This is demonstrated by Abhishek Sahay.