# TASKFORGE — CRUD Task Manager

A full-stack CRUD application built with **Express.js** (Node.js) and vanilla **HTML/CSS/JavaScript**.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend**: Node.js + Express.js
- **Storage**: In-memory (array) — easy to swap for MongoDB/SQLite

## Features
- ✅ **Create** — Add tasks with title, description, priority & status
- ✅ **Read** — View all tasks with live filters by status or priority
- ✅ **Update** — Edit any task via a modal dialog
- ✅ **Delete** — Remove tasks with confirmation
- ✅ Live stats bar (total / done / in-progress / pending)
- ✅ Toast notifications for all operations

## REST API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /api/tasks       | Fetch all tasks    |
| GET    | /api/tasks/:id   | Fetch single task  |
| POST   | /api/tasks       | Create a new task  |
| PUT    | /api/tasks/:id   | Update a task      |
| DELETE | /api/tasks/:id   | Delete a task      |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open in browser
open http://localhost:3000
```

For development with auto-reload:
```bash
npm install -g nodemon
npm run dev
```

## Project Structure
```
crud-app/
├── server.js          # Express backend (REST API)
├── package.json
└── public/
    └── index.html     # Frontend (HTML + CSS + JS)
```
