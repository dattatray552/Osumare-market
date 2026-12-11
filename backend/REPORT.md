# Approach Report — Tasks API

## What I built
A REST API with Node.js and Express to manage tasks with the five required endpoints, plus all bonus items: pagination, sorting, filtering and JWT authentication.

## Project structure
- `server.js` – starts the server.
- `src/app.js` – sets up Express, middleware and routes.
- `src/routes/` – maps URLs to controller functions.
- `src/controllers/` – the logic for each endpoint.
- `src/middleware/` – validation, authentication and error handling.
- `src/data/store.js` – the in-memory arrays (tasks and users).

Splitting the code like this means each file has one job, so it is easy to read and to test.

## Decisions and algorithms
1. **Storage:** a plain array of objects. Lookup uses `Array.find` (O(n)), which is fine for a small in-memory list. With a database or a very large list I would use a `Map` keyed by id for O(1) lookup.
2. **IDs:** a separate counter, so an id is never reused after a delete.
3. **Validation:** middleware checks the body before the controller runs, so controllers only deal with valid data. Errors are returned together in a list.
4. **Listing:** the order of work is filter → sort → paginate. Paginating first would give wrong pages. I copy the array before sorting so the stored order is never changed. Priority is sorted by rank (low < medium < high) instead of alphabetically.
5. **Authentication:** passwords are hashed with bcrypt, login returns a JWT that expires in 1 hour, and a middleware protects POST, PUT and DELETE. Login returns the same message for a wrong username or wrong password so usernames cannot be guessed.
6. **Errors:** a 404 handler for unknown routes and one central error handler that returns 400 for broken JSON and 500 for anything unexpected, without leaking internal details.

## Limits and next steps
- Data is lost on restart (required by the task). A database such as MongoDB or PostgreSQL would replace `store.js`.
- The JWT secret should come from an environment variable in production.
- Next: automated tests (Jest + Supertest), rate limiting and a task owner per user.
