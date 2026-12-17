# Job Portal Server

## Project Brief

This is the backend API for a job portal. Users create an account, log in, and post or manage jobs. Anyone can browse all jobs with search, sort, and pagination.

**Stack:** Node.js, Express, TypeScript, MongoDB (Mongoose).

**Main features:**

- User signup and login with JWT access and refresh tokens.
- Create, list, update, and delete jobs. Only the job owner can update or delete a job.
- Public job list with search, sort, and pagination.
- Rate limiting on login and signup.
- Central error handler with safe error output in production.
- Postman examples in `postman/`.

## Getting Started

1. Add the required values to `server/.env`. See `src/config/index.ts` for the full list of environment variables.
2. Install packages: `npm install`
3. Run in development: `npm run dev`
4. Build: `npm run build`
5. Start: `npm start`

Default port is `5001`. API base path is `/api/v1`.

## Table of Contents

- [Auth Routes](#auth-routes)

## Auth Routes

Base path: `/api/v1/auth`

- **POST /auth/login**: Login a user.

  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns `accessToken`, `refreshToken`, and `user` in `data`.
  - Also sets the refresh token in an `httpOnly` cookie.
  - Rate limited: 30 requests per 15 minutes per IP.

- **POST /auth/refresh-token**: Get new tokens.

  - Reads the refresh token from the `refreshToken` cookie.
  - Returns new `accessToken`, `refreshToken`, and `user`.
  - Also sets the new refresh token in the cookie.

- **POST /auth/logout**: Logout a user.

  - Clears the `refreshToken` cookie.
  - Returns `data: null`.
