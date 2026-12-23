# Aishwarya Arjunan | AI & Software Portfolio

A responsive portfolio showcasing projects in artificial intelligence, machine learning, deep learning, and software development. The site pairs a React interface with an Express API and a persistent SQLite database.

## Overview

The portfolio presents a personal introduction, technical skills, featured projects, and contact information. Project and profile content are fetched from the backend, so updates can be made through the content management commands.

## Tech stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19 | Component-based interface and interactive project views |
| Styling | CSS3 | Responsive layouts, gradients, transitions, and reduced-motion support |
| Build tool | Vite 6 | Development server, hot updates, and production builds |
| Runtime | Node.js 22.13+ | Server runtime and built-in SQLite integration |
| Backend | Express 5 | REST API, request validation, and production static serving |
| Database | SQLite via `node:sqlite` | Persistent profile, project, and contact data |
| Development | npm, Concurrently | Dependency management and running both servers together |
| Testing | Node.js test runner | API integration tests |

## Features

- Responsive layouts for desktop, tablet, and mobile
- Animated blue, violet, and teal text gradients
- Horizontally scrolling project collection with hover pause, playback controls, and manual navigation
- Project category filters and detailed project dialogs
- Profile, skills, and social links loaded from the API
- Contact form with server-side validation and SQLite storage
- Keyboard focus styles and reduced-motion preferences

## Getting started

### Prerequisites

- Node.js 22.13 or newer
- npm

Node.js may display an experimental warning for its built-in SQLite module, depending on the version.

### Run locally

From the portfolio directory, install dependencies and start the development servers.

```powershell
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite serves the frontend and proxies `/api` requests to Express on port 3001. The SQLite database is created automatically at `server/data/portfolio.sqlite`.

Press `Ctrl+C` to stop the servers.

### Production build

```powershell
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001). Express serves the built frontend from `dist` and handles API requests.

## API reference

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Returns the API health status |
| GET | `/api/profile` | Returns the profile, skills, and social links |
| GET | `/api/projects` | Returns the ordered project collection |
| GET | `/api/projects/:slug` | Returns one project by its slug |
| POST | `/api/messages` | Validates and stores a contact message |

The contact endpoint accepts a JSON body with `name`, `email`, and `message`.

```json
{
  "name": "Alex Smith",
  "email": "alex@example.com",
  "message": "I would like to discuss a project."
}
```

Messages are stored in the `messages` table. The application does not send email or expose a public message-reading endpoint.

## Project structure

```text
portfolio/
├── src/
│   ├── main.jsx            # React components and interactions
│   └── style.css           # Responsive styles and animations
├── server/
│   ├── index.js            # Express server and API routes
│   ├── db.js               # SQLite setup and migrations
│   ├── curated.js          # Initial profile and project content
│   └── api.test.js         # API integration tests
├── scripts/
│   ├── content.js          # Content export and import
│   └── make-art.js         # Sculpture SVG generator
├── public/                 # Static artwork and favicon
├── index.html              # HTML entry point
├── vite.config.js          # Vite and API proxy configuration
└── package.json            # Dependencies and npm scripts
```

## Customize content

Export the current profile and projects to a JSON file.

```powershell
npm run content -- export content.json
```

Edit the file to update the biography, skills, social links, project descriptions, artwork choices, or repository URLs. Import the changes with the following command.

```powershell
npm run content -- import content.json
```

The import replaces the profile and project collection in a transaction while preserving contact messages. Project slugs must be unique and use lowercase letters, numbers, and hyphens. An optional HTTPS `url` adds a repository link to the project dialog.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite and the Express API |
| `npm run build` | Builds the frontend for production |
| `npm start` | Starts the production Express server |
| `npm test` | Runs API integration tests |
| `npm run content -- export content.json` | Exports portfolio content |
| `npm run content -- import content.json` | Imports portfolio content |
| `npm run art` | Regenerates the sculpture SVG |

## Configuration and deployment

| Environment variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3001` | Express server port |
| `PORTFOLIO_DB` | `server/data/portfolio.sqlite` | SQLite database path |

If the development API port changes, update the proxy target in `vite.config.js`. For public deployment, use HTTPS, persistent writable storage, database backups, and appropriate abuse protection. The contact rate limiter is in memory and applies per server process.

## Connect

- [GitHub](https://github.com/aish407/)
- [LinkedIn](https://www.linkedin.com/in/aishwarya-arjunan-613b0432a/)
- [Instagram](https://www.instagram.com/aishwarya_arjunan/)
- [Email](mailto:aishwaryabhavani@gmail.com)
