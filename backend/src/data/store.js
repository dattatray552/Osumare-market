// In-memory "database". Data is lost when the server restarts (as the task asks).

const tasks = [
  {
    id: 1,
    title: "Learn Express",
    description: "Read the routing and middleware docs",
    status: "completed",
    priority: "high",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Build Tasks API",
    description: "Finish CRUD endpoints for the assignment",
    status: "in-progress",
    priority: "medium",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const users = []; // { id, username, passwordHash }

// Counters so ids are never reused, even after a delete
let nextTaskId = tasks.length + 1;
let nextUserId = 1;

const getNextTaskId = () => nextTaskId++;
const getNextUserId = () => nextUserId++;

module.exports = { tasks, users, getNextTaskId, getNextUserId };
