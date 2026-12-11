# Listify - Task Manager (MERN Stack)

A full-stack task management web application built with MongoDB, Express, React (Vite), Tailwind CSS, and Node.js.

## Features

- JWT authentication (Register, Login, Logout, persistent sessions)
- Protected routes with automatic redirect to `/login`
- Task CRUD (create, read, update, delete with confirmation)
- Task customization: emoji icon, 13 card colors, tags (`Daily Routine`, `Study`, plus custom tags), and repeat cycle settings (Daily / Weekly with weekday multi-select / Monthly)
- Live debounced search by title or description, combined with status filtering (`All`, `To Do`, `In Progress`, `Done`) and sidebar list filtering
- Interactive monthly calendar widget with month/year navigation and today highlight
- Persistent dark mode across all pages
- Toast notifications via `react-toastify`
- Responsive layout for desktop and mobile

## Project Structure

```text
listify/
├── frontend/          # React + Vite + Tailwind CSS client
├── backend/           # Node.js + Express + Mongoose REST API
├── .gitignore
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 18+
- MongoDB (local instance or MongoDB Atlas connection string)

### 1. Backend Setup

```bash
cd listify/backend
npm install
cp .env.example .env
```

Update `backend/.env` with your local or Atlas MongoDB URI and a strong `JWT_SECRET`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/listify
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd listify/frontend
npm install
cp .env.example .env
```

Update `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Server port for local development | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `long_random_string` |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `CLIENT_URL` | Allowed CORS origin(s), comma-separated | `https://your-app.vercel.app` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for backend API requests | `https://your-api.vercel.app/api` |

## API Endpoints

All `/api/tasks` routes and `/api/auth/me` require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/auth/register` | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Login user and return JWT |
| `GET` | `/api/auth/me` | Get authenticated user profile |
| `GET` | `/api/tasks` | List user tasks (`?search=`, `?status=`, `?tag=`) and counts |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `PUT` | `/api/tasks/:id` | Update a task (partial or full) |
| `DELETE` | `/api/tasks/:id` | Permanently delete a task |

## Deploying to Vercel & MongoDB Atlas

### 1. MongoDB Atlas Setup

1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write permissions.
3. Under **Network Access**, allow access from `0.0.0.0/0` so Vercel serverless functions can connect.
4. Copy the connection string and replace `<username>` and `<password>`.

### 2. Deploy Backend (`listify/backend`)

1. Push the repository to GitHub.
2. Create a new project in Vercel, import your repo, and set **Root Directory** to `listify/backend` (or `backend` if `listify` is the repo root).
3. `backend/vercel.json` routes all requests to `server.js`, which exports the Express app and caches the Mongoose connection across invocations.
4. Add Environment Variables in Vercel: `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL` (set it to your frontend URL after the frontend is deployed, then redeploy the backend).
5. Deploy and copy the backend URL (e.g., `https://listify-api.vercel.app`).

### 3. Deploy Frontend (`listify/frontend`)

1. Create a second project in Vercel from the same repository and set **Root Directory** to `listify/frontend` (or `frontend`).
2. `frontend/vercel.json` configures SPA rewrites so React Router paths (`/login`, `/tasks/new`, etc.) resolve to `/index.html`.
3. Add Environment Variable: `VITE_API_URL=https://listify-api.vercel.app/api`.
4. Deploy and copy the frontend URL (e.g., `https://listify-app.vercel.app`).
5. Update `CLIENT_URL` in the backend Vercel project to match the deployed frontend URL and redeploy the backend.

