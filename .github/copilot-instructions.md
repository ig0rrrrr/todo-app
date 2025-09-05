# Copilot Instructions for Todo App

## Overview
This is a full-stack Todo application with a React frontend and Node.js backend, containerized using Docker and orchestrated with Docker Compose. The backend supports both MySQL and SQLite for persistence. The architecture is designed for easy onboarding, rapid development, and best-practice container workflows.

## Architecture & Data Flow
- **Frontend (`client/`)**: React app built with Vite. During development, runs on its own container and port (5173). In production, built static assets are served by the backend.
- **Backend (`backend/`)**: Node.js/Express API. Handles all `/api/*` requests. Supports MySQL (default) and SQLite (for tests/specs).
- **Proxy (`traefik`)**: Routes `/api/*` to backend, all other requests to frontend, and `db.localhost` to phpMyAdmin.
- **Database (`mysql`)**: MySQL 8.0, with persistent volume. Credentials and DB name are hardcoded for local dev.
- **phpMyAdmin**: Accessible at `http://db.localhost` for DB inspection.

## Developer Workflows
- **Start Dev Environment**: `docker compose up -d` (requires Docker Desktop)
- **Stop Environment**: `docker compose down`
- **Live Reload**: Changes in `client/src` or `backend/src` are synced into containers and trigger reloads (see `compose.yml` `develop.watch`).
- **Frontend Dev Server**: Accessible at `http://localhost` (proxied to port 5173)
- **Backend API**: Accessible at `http://localhost/api/*` (proxied to port 3000)
- **Database Admin**: `http://db.localhost` (phpMyAdmin)

## Testing & Formatting
- **Backend Tests**: Run with `yarn test` (Jest, see `backend/spec/`).
- **Formatting**: Use `yarn format` and `yarn format-check` (Prettier config in `package.json`).
- **Frontend Lint/Format**: `yarn lint`, `yarn format`, `yarn format-check` in `client/`.

## Project-Specific Patterns & Conventions
- **API Routes**: All backend routes are under `/api/*` (see `backend/src/routes/`).
- **Persistence Layer**: Supports both MySQL and SQLite (see `backend/src/persistence/`).
- **Static Assets**: In production, frontend build output is copied to `backend/src/static` and served by backend.
- **Container Build Stages**: Multi-stage Dockerfile for dev, test, and production. Use `backend-dev` and `client-dev` for development, `final` for production.
- **Traefik Labels**: Routing is configured via labels in `compose.yml`.
- **No SSR**: Frontend is purely client-side rendered.

## Key Files & Directories
- `compose.yml`: Service definitions, live reload, routing, volumes.
- `Dockerfile`: Multi-stage builds for client/backend/test/final.
- `backend/src/`: Express server, routes, persistence.
- `backend/spec/`: Jest tests for backend routes and persistence.
- `client/src/`: React components, entry points, styles.
- `client/public/`: Static assets for frontend.

## External Dependencies
- **React, Vite, Bootstrap**: Frontend stack.
- **Express, MySQL2, SQLite3, UUID**: Backend stack.
- **Jest, Nodemon, Prettier, ESLint**: Dev tooling.
- **Traefik, phpMyAdmin, MySQL**: Containerized services.

## Example: Adding a Backend Route
1. Create a new file in `backend/src/routes/` (e.g., `newRoute.js`).
2. Export an Express router and mount it in `backend/src/index.js`.
3. Add tests in `backend/spec/routes/`.

---

If any section is unclear or missing important project-specific details, please provide feedback so this guide can be improved for future AI agents.
