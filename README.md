# Full Stack Intern Assignment - Task Manager App

This is a complete full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js). It features user authentication, a protected dashboard, and CRUD functionality for tasks.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Prerequisites

- Node.js (v14+)
- MongoDB (Local instance running on `mongodb://127.0.0.1:27017`)
- **Note**: If no local/cloud MongoDB is found, the app will automatically start an **In-Memory MongoDB Server** for demo purposes.

## Installation & Setup

### 1. Backend Setup

1.  Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment Variables:
    - A `.env` file has been created with default values:
      ```
      PORT=5000
      MONGO_URI=mongodb://127.0.0.1:27017/intern-project
      JWT_SECRET=your_super_secret_key_change_in_production
      ```
    - Ensure your local MongoDB is running.
4.  Start the server:
    ```bash
    npm run dev
    ```
    - The server will run on `http://localhost:5050`.

### 2. Frontend Setup

1.  Open a new terminal and navigate to the `frontend` folder:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    - The app will run on `http://localhost:5173`.

## Features

- **Authentication**: Usage of JWT for secure Signup and Login.
- **Protected Routes**: Dashboard and Profile pages are only accessible to logged-in users.
- **Task Management**: Create, Read, Update, and Delete tasks.
- **Profile**: View and update user profile name.
- **Responsive Design**: Built with Tailwind CSS for a mobile-friendly UI.

## API Endpoints

- **POST** `/api/v1/auth/signup` - Register a new user
- **POST** `/api/v1/auth/login` - Login user and get token
- **GET** `/api/v1/users/me` - Get current user profile (Protected)
- **PUT** `/api/v1/users/me` - Update current user profile (Protected)
- **GET** `/api/v1/tasks` - Get all tasks for logged-in user (Protected)
- **POST** `/api/v1/tasks` - Create a new task (Protected)
- **PUT** `/api/v1/tasks/:id` - Update a task (Protected)
- **DELETE** `/api/v1/tasks/:id` - Delete a task (Protected)

## Project Structure

- `backend/src/models`: Mongoose schemas.
- `backend/src/controllers`: Route logic.
- `backend/src/routes`: API route definitions.
- `backend/src/middleware`: Auth and Error middleware.
- `frontend/src/pages`: React pages (Login, Dashboard, etc.).
- `frontend/src/components`: Reusable components (Navbar, TaskForm).
- `frontend/src/context`: React Context for Authentication state.
