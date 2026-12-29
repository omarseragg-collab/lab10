# Lab 10 - Docker, Railway and GitHub Actions

The mini-twitter API from Lab 8, now with MongoDB, Docker and a CI workflow, plus a small React frontend in [`client`](client).

**Name:** Omar Mohamed Serag  
**ID:** 24P0429

## Run the backend with Docker

```
docker build -t lab10 .
docker run -p 5000:5000 lab10
```

Open `http://localhost:5000/api/health`. Without `MONGO_URI` the server still starts, but the posts routes return `503`.

## Run everything with Docker Compose

```
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Run the test

```
npm install
npm test
```

## Environment variables

| Variable | Service | Description |
|---|---|---|
| `PORT` | backend, frontend | Port to listen on (set by Railway) |
| `MONGO_URI` | backend | MongoDB connection string |
| `CLIENT_URL` | backend | Frontend URL allowed by CORS, without a `/` at the end |
| `VITE_API_URL` | frontend | Backend URL, needed at build time |

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/posts` | Read all posts |
| GET | `/api/posts/:id` | Read one post |
| POST | `/api/posts` | Add a post (`name`, `content`) |
| PUT | `/api/posts/:id` | Edit a post (`name`, `content`) |
| DELETE | `/api/posts/:id` | Delete a post and its comments |
| GET | `/api/posts/:id/comments` | Read post comments |
| POST | `/api/posts/:id/comments` | Add a comment (`comment`) |
