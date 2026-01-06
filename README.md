# Simple Task Manager (Dockerized Web Application)

This project is a simple task management web application developed as part of a Docker containerization assignment.  
The application consists of a Node.js backend, a PostgreSQL database, and a simple HTML frontend.  
All backend and database services are fully containerized using Docker and managed with Docker Compose.

---

## Project Features

- Add new tasks
- View existing tasks
- REST API built with Express
- PostgreSQL database
- Fully Dockerized backend and database
- Frontend communicates with backend via HTTP
- CORS enabled for frontend-backend communication

---

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose
- HTML, CSS, JavaScript

---

## Project Structure

```js
task-manager/
├── backend/
│ ├── app.js
│ ├── db.js
│ ├── Dockerfile
│ ├── package.json
│ └── .env
├── db/
│ └── init.sql
├── frontend/
│ └── index.html
├── docker-compose.yml
└── README.md
```


---

## Application Architecture

Frontend (Browser)
↓
Node.js Backend (Docker Container)
↓
PostgreSQL Database (Docker Container)


The backend connects to the database using the Docker service name `db`.

---

## Environment Variables

The backend uses the following environment variables:

```js
DB_HOST=db
DB_USER=taskuser
DB_PASS=taskpass
DB_NAME=taskdb
```


These variables are loaded using Docker Compose.

---

## 🚀 How to Run the Project

### Prerequisites
- Docker
- Docker Compose

### Step 1: Clone the repository

```bash
git clone <your-github-repo-url>
cd taskk
```

### Step 2: Build and start containers

docker-compose up --build


### Step 3: Verify backend is running

Open in browser: 
``` js http://localhost:3000/tasks ```

# Frontend Usage

1. Open the frontend file:

frontend/index.html

2. Enter a task in the input field

3. Click Add Task

4. Tasks will appear in the list below


# API Endpoints

### Get all tasks
```js GET /tasks ```

### Add a new task
```js 
POST /tasks
Content-Type: application/json

{
  "title": "Learn Docker"
}
```

# Docker Configuration
1. Backend uses a custom Dockerfile based on the official Node.js image

2. PostgreSQL uses the official PostgreSQL image

3. Docker volumes are used for persistent database storage

4. Docker Compose manages multi-container setup


# Problems Encountered and Solutions
1. Database connection error

Cause: Backend attempted to connect to localhost
Solution: Used Docker service name db as the database host

2. Environment variables not loaded

Cause: Node.js does not load .env automatically
Solution: Used Docker Compose env_file feature

3. Port already in use

Cause: Backend was already running on the same port
Solution: Stopped local server and used Docker containers only

4. CORS policy error

Cause: Frontend and backend were running on different origins
Solution: Enabled CORS middleware in the Express backend


# License

This project is created for educational purposes as part of a Docker containerization assignment.