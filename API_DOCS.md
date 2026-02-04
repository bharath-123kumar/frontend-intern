# API Documentation

Base URL: `http://localhost:5050/api/v1`

## Authentication

### Signup
- **Endpoint**: `POST /auth/signup`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
  ```

### Login
- **Endpoint**: `POST /auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: `200 OK` (Same as Signup)

## User Profile

### Get Current User
- **Endpoint**: `GET /users/me`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `200 OK`
  ```json
  {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "..."
  }
  ```

### Update Profile
- **Endpoint**: `PUT /users/me`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "John Updated"
  }
  ```
- **Response**: `200 OK` (Updated user object)

## Tasks

### Get Tasks
- **Endpoint**: `GET /tasks`
- **Query Params**: `search` (Optional - search in title or description)
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `200 OK`
  ```json
  [
    {
      "_id": "60d0fe4f5311236168a109cb",
      "user": "60d0fe4f5311236168a109ca",
      "title": "Buy groceries",
      "description": "Milk, Eggs, Bread",
      "status": "pending",
      "createdAt": "..."
    }
  ]
  ```

### Create Task
- **Endpoint**: `POST /tasks`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "title": "Buy groceries",
    "description": "Milk, Eggs, Bread",
    "status": "pending"
  }
  ```
- **Response**: `200 OK` (Created task object)

### Update Task
- **Endpoint**: `PUT /tasks/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: (Any field to update)
  ```json
  {
    "status": "completed"
  }
  ```
- **Response**: `200 OK` (Updated task object)

### Delete Task
- **Endpoint**: `DELETE /tasks/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `200 OK`
  ```json
  {
    "id": "60d0fe4f5311236168a109cb"
  }
  ```
