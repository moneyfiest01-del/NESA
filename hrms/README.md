# HRMS Project

This project is a full-stack Human Resource Management System built with React, Node.js, Express, MySQL, express-session, and Bootstrap.

## Folder Structure

- `backend/` - Express API server
- `frontend/` - React web application
- `database/hrms.sql` - MySQL database creation script

## Setup

### 1. Create the MySQL database

1. Start MySQL server.
2. Run `database/hrms.sql` in your MySQL client to create the `hrms` database and seed sample data.

### 2. Backend

```bash
cd backend
npm install
```

Update `.env` if needed, especially `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `SESSION_SECRET`.

Start backend:

```bash
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend expects the backend API at `http://localhost:5000/api`.

## Authentication

- Use the login page to authenticate.
- Protected routes are available only after login.
- Logout destroys the session and redirects to login.

## Features

- Employee CRUD with search
- Department CRUD with search
- Position CRUD with search
- User CRUD with secure password hashing
- On Leave report grouped by department
- Dashboard statistics with total counts
- Responsive Bootstrap UI
