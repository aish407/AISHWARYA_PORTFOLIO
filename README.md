# Aishwarya Arjunan | AI & Software Developer Portfolio

A modern, responsive full-stack personal portfolio built with React, Vite, Node.js, Express.js, and SQLite.

## About Me

Hi, I’m Aishwarya Arjunan. I’m interested in artificial intelligence, machine learning, deep learning, and software development. I enjoy exploring how computer vision, data analysis, and modern web technologies can help solve practical problems.

This portfolio brings together my featured projects, technical skills, and contact information in one place.

## About the Project

The portfolio uses a full-stack architecture. React renders the interface and fetches profile and project data from an Express REST API. The Node.js backend reads and writes data using SQLite.

Project cards scroll horizontally and pause on hover. Visitors can filter the collection, open project details, and follow available repository links. The contact form validates submissions and saves messages in SQLite.

## Features

- Responsive desktop, tablet, and mobile layouts
- Personal introduction and technical skills showcase
- Dynamic project cards loaded from SQLite
- Horizontal project carousel with hover pause and playback controls
- Project filters and detail dialogs
- Animated text gradients and reduced-motion support
- GitHub, LinkedIn, Instagram, and email links
- Contact form with server-side validation
- Loading and error states

## Tech Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React 19 | Components, hooks, and interface state |
| Vite 6 | Development server and production builds |
| JavaScript | Application logic and interactions |
| HTML5 and CSS3 | Page structure, responsive styling, and animations |
| Fetch API | Requests to the backend |

### Backend

| Technology | Purpose |
| --- | --- |
| Node.js | Server runtime |
| Express 5 | REST API routes and request handling |
| REST API | Profile, project, and contact endpoints |

### Database

| Technology | Purpose |
| --- | --- |
| SQLite | Persistent profile, project, and contact records |
| `node:sqlite` | Built-in Node.js SQLite driver |

### Development Tools

- npm for dependency management and scripts
- Concurrently for running the frontend and backend together
- Node.js test runner for API integration tests
- Git and GitHub for version control and project sharing

## Application Architecture

```text
React + Vite
     |
     | Fetch API / HTTP
     v
Express REST API
     |
     v
Node.js + SQLite
     |
     | JSON response
     v
React state and dynamic project cards
```

## Project Structure

```text
portfolio/
├── src/
│   ├── main.jsx            # React components and interactions
│   └── style.css           # Responsive styles and animations
├── server/
│   ├── index.js            # Express server and API routes
│   ├── db.js               # SQLite initialization and migrations
│   ├── curated.js          # Initial profile and project content
│   └── api.test.js         # API integration tests
├── scripts/
│   ├── content.js          # Content export and import
│   └── make-art.js         # Sculpture SVG generator
├── public/                 # Static artwork and favicon
├── index.html              # HTML entry point
├── vite.config.js          # Vite and API proxy configuration
├── package.json
└── README.md
```

## Featured Projects

### 1. Crowd Management Intelligence

An AI-powered bus crowd monitoring system that uses computer vision and object tracking to estimate passenger occupancy and connect counts with GPS information.

**Technologies** · Python, YOLOv8, Flask, SQLite

[View project on GitHub](https://github.com/aish407/Crowd_Analysis_in_BUS)

### 2. UrbanSense AI Intelligence

An urban intelligence concept exploring AI-assisted monitoring and visual insights into city conditions.

**Technologies and focus** · AI, Urban Intelligence, Analytics

### 3. CacheKart

A Java caching project that compares LRU and LFU eviction policies, supports per-entry expiration, and visualizes cache metrics.

**Technologies** · Java, LRU, LFU, TTL

[View project on GitHub](https://github.com/aish407/HackForge_ai_Project)

### 4. MovIqSense

A road intelligence platform that explores vehicle-mounted cameras for detecting road users and road defects, with location-based dashboards.

**Technologies** · Python, YOLO, Computer Vision, GIS

[View project on GitHub](https://github.com/aish407/SIH_PROJECT)

### 5. AI Data Analyst

A Streamlit application for asking natural-language questions about CSV and Excel datasets.

**Technologies** · Python, Streamlit, Pandas, DuckDB, DeepSeek

[View project on GitHub](https://github.com/aish407/AI_DATA_ANALYST-v1)

### 6. SyncShield

A SaaS prototype for validating customer data and previewing ERP synchronization changes.

**Technologies and focus** · Python, SaaS, Data Validation

[View project on GitHub](https://github.com/aish407/UC-02-ERP_Synchronisation_preivew_SaaS_SyncSheild)

### 7. Zenova

A mental wellbeing application exploring conversational support and views for mood, sleep, and stress.

**Technologies** · Python, Streamlit, AI

[View project on GitHub](https://github.com/aish407/Zenova-Mental_healthCareAI)

### 8. KabadiSetu

A recycling transaction prototype with SQLite storage and an image detection endpoint for motors.

**Technologies** · Python, SQLite, Computer Vision

[View project on GitHub](https://github.com/aish407/SIH-PROJECT-2026)

## Backend API Documentation

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check the API health status |
| GET | `/api/profile` | Retrieve profile, skills, and social links |
| GET | `/api/projects` | Retrieve the ordered project collection |
| GET | `/api/projects/:slug` | Retrieve one project by slug |
| POST | `/api/messages` | Validate and save a contact message |

### Example Project Response

```json
{
  "slug": "cachekart",
  "title": "CacheKart",
  "category": "Systems",
  "art": "cache",
  "description": "A Java caching project comparing LRU and LFU eviction with TTL and live metrics.",
  "details": "A dependency-free Java caching project with a thread-safe generic cache.",
  "stack": ["Java", "Caching", "LRU / LFU"],
  "url": "https://github.com/aish407/HackForge_ai_Project"
}
```

This example shows one project object. The list endpoint returns an array of project objects.

## Installation and Setup

### Prerequisites

- Node.js 22.13 or newer
- npm
- Git, if cloning the repository

### 1. Open the Project

Open PowerShell in the portfolio directory. If using the local copy, run the following command.

```powershell
cd "C:/Users/Aishwarya/Documents/Codex/2026-12-23/ma/outputs/portfolio"
```

### 2. Install Dependencies

```powershell
npm install
```

### 3. Start the Development Servers

```powershell
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

The same command starts the Express API at [http://localhost:3001](http://localhost:3001). Vite proxies requests from `/api` to the backend.

### 4. Build for Production

```powershell
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001) to view the production build.

## Database Workflow

1. Node.js opens the SQLite database at `server/data/portfolio.sqlite`.
2. The backend creates the required tables and seeds the initial content when the database is new.
3. Express receives requests and queries SQLite using prepared statements.
4. The API returns profile and project data as JSON.
5. React renders the content and stores valid contact submissions through the API.

Contact messages remain in the local database. The application does not send email notifications.

## How It Works

1. React loads the profile and project collection through the Fetch API.
2. Express handles the incoming HTTP requests.
3. SQLite provides the stored records.
4. React updates its state and displays the project cards.
5. Visitors can filter projects, pause the carousel, and open project details.

## Content Management

Export the current profile and projects.

```powershell
npm run content -- export content.json
```

Edit the JSON file and import it to update the portfolio.

```powershell
npm run content -- import content.json
```

Importing replaces the profile and project collection while preserving contact messages. Each project needs a unique lowercase slug. An optional HTTPS `url` adds a repository link.

## Testing

```powershell
npm test
```

The API tests cover health checks, profile and project retrieval, missing projects, and contact form validation.

## Learning Outcomes

This project demonstrates practical use of

- React components, hooks, and asynchronous requests
- Responsive layouts and accessible motion controls
- Node.js and Express REST API development
- SQLite persistence and prepared statements
- Frontend and backend integration
- Automated API testing and production builds

## Future Enhancements

- Authenticated project management dashboard
- Protected project creation, update, and deletion endpoints
- Email notifications for new contact messages
- Portfolio analytics

## Connect With Me

**Aishwarya Arjunan**  
AI & Software Development Enthusiast

- [GitHub](https://github.com/aish407/)
- [LinkedIn](https://www.linkedin.com/in/aishwarya-arjunan-613b0432a/)
- [Instagram](https://www.instagram.com/aishwarya_arjunan/)
- [Email](mailto:aishwaryabhavani@gmail.com)
