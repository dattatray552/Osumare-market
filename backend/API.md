# Tasks API Documentation

Base URL: `http://localhost:5000`
All requests and responses use JSON. Send `Content-Type: application/json` with a body.

## Task object
```json
{
  "id": 1,
  "title": "Learn Express",
  "description": "Read the routing and middleware docs",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "createdAt": "2026-12-11T09:45:32.254Z",
  "updatedAt": "2026-12-11T09:45:32.254Z"
}
```

## Status codes used
| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad request (validation failed, bad id, bad query) |
| 401 | Missing or invalid token |
| 404 | Task or route not found |
| 409 | Username already taken |
| 500 | Unexpected server error |

## Authentication (bonus)
Reading tasks is public. Creating, updating and deleting need a token.

### Register — `POST /auth/register`
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"pratik","password":"secret123"}'
```
Response `201`: `{ "message": "User registered", "user": { "id": 1, "username": "pratik" } }`

### Login — `POST /auth/login`
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"pratik","password":"secret123"}'
```
Response `200`: `{ "token": "eyJhbGciOi..." }`
Use it in later requests: `Authorization: Bearer <token>` (valid for 1 hour).

## Endpoints

### 1. Get all tasks — `GET /tasks` (public)
Optional query parameters:

| Param | Example | Meaning |
|---|---|---|
| `status` | `status=completed` | filter by status |
| `priority` | `priority=high` | filter by priority |
| `search` | `search=api` | text in title or description |
| `sortBy` | `sortBy=priority` | `id`, `title`, `status`, `priority`, `createdAt` |
| `order` | `order=desc` | `asc` (default) or `desc` |
| `page` | `page=2` | default 1 |
| `limit` | `limit=5` | default 10, max 100 |

```bash
curl "http://localhost:5000/tasks?status=pending&sortBy=priority&order=desc&page=1&limit=5"
```
Response `200`:
```json
{
  "data": [ { "id": 2, "title": "Build Tasks API", "...": "..." } ],
  "pagination": { "page": 1, "limit": 5, "totalItems": 1, "totalPages": 1 }
}
```

### 2. Get one task — `GET /tasks/:id` (public)
```bash
curl http://localhost:5000/tasks/1
```
`200` with the task, or `404`: `{ "message": "Task with id 99 not found" }`

### 3. Create a task — `POST /tasks` (token needed)
Required: `title`, `description`. Optional: `status` (default `pending`), `priority` (default `medium`).
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Write report","description":"Explain my approach","priority":"high"}'
```
Response `201`: the new task.
Response `400`:
```json
{ "message": "Validation failed", "errors": ["title is required and must be a non-empty string"] }
```

### 4. Update a task — `PUT /tasks/:id` (token needed)
`title` and `description` are required. `status` and `priority` are optional (old values are kept).
```bash
curl -X PUT http://localhost:5000/tasks/2 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Build Tasks API","description":"All endpoints done","status":"completed"}'
```
Response `200`: updated task. `404` if the id does not exist.

### 5. Delete a task — `DELETE /tasks/:id` (token needed)
```bash
curl -X DELETE http://localhost:5000/tasks/2 -H "Authorization: Bearer <token>"
```
Response `200`: `{ "message": "Task deleted", "task": { ... } }`

## Testing with Postman
1. Send `POST /auth/register`, then `POST /auth/login` and copy the token.
2. In the request's **Authorization** tab choose **Bearer Token** and paste it.
3. Try each endpoint above.
