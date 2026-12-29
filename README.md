# Todo Backend Assignment

REST API built with Node.js, Express, MongoDB/Mongoose, JWT and bcryptjs. Implements the assignment's Authentication, Todo and User/Admin modules.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas database

## Run locally
1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` and a unique `JWT_SECRET` of at least 32 characters.
6. Run `npm run dev`.
7. Visit `http://localhost:4000` and `http://localhost:4000/api-docs`.

If SMTP settings are not configured, verification and password-reset codes are printed in the terminal running the API. Configure SMTP before public deployment.

## Admin setup
The first registered account is a normal user. After verifying it, use MongoDB Compass or Atlas Data Explorer to change that user's `role` field to `admin`. Never expose an endpoint that lets a user promote themselves. Then log in again to obtain an admin token.

## API routes
Base URL: `http://localhost:4000`

### Authentication (public)
- `POST /api/auth/signup` — `{name,email,password}`
- `POST /api/auth/login` — `{email,password}`
- `POST /api/auth/verify-account` — `{email,code}`
- `POST /api/auth/resend-verification-code` — `{email}`
- `POST /api/auth/forgot-password` — `{email}`
- `POST /api/auth/reset-password` — `{email,code,newPassword}`

### Todos (Bearer token required)
- `POST /api/todos` — `{title,description,status}`
- `GET /api/todos`
- `GET /api/todos/:id`
- `PATCH /api/todos/:id` — any of `{title,description,status}`
- `DELETE /api/todos/:id`

Statuses: `pending`, `in-progress`, `completed`. Users can access only their own todos.

### User and Admin (Bearer token required)
- `GET /api/users/profile`
- `PATCH /api/users/profile` — `{name}`
- `PATCH /api/users/change-password` — `{currentPassword,newPassword}`
- `GET /api/users/admin/users` — admin only
- `PATCH /api/users/admin/users/:id/status` — admin only, `{isActive:true|false}`

## Postman
Import `postman/Todo-Backend-Assignment.postman_collection.json` and `postman/Todo-Backend-Assignment.postman_environment.json`. Select the environment. The collection saves the token and created todo ID automatically where possible. Complete signup/verification first; the verification code is printed in the server console when SMTP is not configured.

## Deployment
A `render.yaml` blueprint is included. Create a MongoDB Atlas database, create a Render web service from this repository, set `MONGODB_URI`, and deploy. Set `JWT_SECRET` to a secure random value and configure SMTP environment variables for email delivery. Deployment requires your own hosting/database accounts and credentials; do not commit `.env`.

## Security notes
- Passwords are hashed with bcryptjs.
- Verification and reset codes are stored as SHA-256 hashes and expire after 10 minutes.
- JWT-protected routes validate account status.
- Admin routes require `role: admin`.
- Todo queries are scoped to the authenticated owner.
- Rate limiting, Helmet, input validation and centralized error handling are enabled.
