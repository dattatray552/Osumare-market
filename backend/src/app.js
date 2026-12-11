const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

// Simple health check, handy to see if the server is alive
app.get("/", (req, res) => {
  res.json({ message: "Tasks API is running. Use /tasks and /auth endpoints." });
});

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

// These two must stay at the bottom
app.use(notFound);
app.use(errorHandler);

module.exports = app;
