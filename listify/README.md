# Listify - Task Manager

Listify is a full-stack task management application built using the MERN stack. Users can create an account, log in, and manage their daily tasks.

## Technologies Used

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT and bcrypt
- Other: Axios, React Router, React Toastify

## Features

- User registration and login
- Secure authentication using JWT
- Protected pages
- Create, view, edit, and delete tasks
- Update task status
- Add emojis and choose task colors
- Add default and custom tags
- Set daily, weekly, or monthly repeat options
- Search tasks by title or description
- Filter tasks by status and tags
- Monthly calendar
- Dark mode
- Toast notifications
- Responsive design for desktop and mobile

## Project Structure

```text
Listify-Task-Manager/
└── listify/
    ├── frontend/
    ├── backend/
    ├── .gitignore
    └── README.md
```

- `frontend` - React application and user interface.
- `backend` - Express API, authentication, and task management.
- `.gitignore` - Files excluded from Git.

## Installation and Setup

### Requirements

- Node.js
- MongoDB

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Listify-Task-Manager/listify
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file and add your MongoDB connection string and JWT secret.

Start the backend:

```bash
npm run dev
```

The backend runs on port `5000`.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file and configure the backend API URL.

Start the frontend:

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get logged-in user |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Check server status |

Task routes and the user profile route require a valid JWT token.

## Deployment

The application can be deployed using Vercel and MongoDB Atlas.

1. Push the project to GitHub.
2. Create a Vercel project for the backend.
3. Configure the required backend environment variables.
4. Deploy the backend.
5. Create another Vercel project for the frontend.
6. Configure the frontend API URL with the deployed backend address.
7. Deploy the frontend.
8. Update the backend's allowed frontend URL and redeploy if needed.

Make sure all required environment variables are configured in Vercel before deployment.

## Author

Developed as a MERN Stack Machine Test Project.
