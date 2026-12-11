const VALID_STATUS = ["pending", "in-progress", "completed"];
const VALID_PRIORITY = ["low", "medium", "high"];

// Checks the request body. PUT replaces the task, so title and description
// are required for both POST and PUT.
function validateTask(req, res, next) {
  const { title, description, status, priority } = req.body || {};
  const errors = [];

  if (typeof title !== "string" || title.trim() === "") {
    errors.push("title is required and must be a non-empty string");
  }

  if (typeof description !== "string" || description.trim() === "") {
    errors.push("description is required and must be a non-empty string");
  }

  if (status !== undefined && !VALID_STATUS.includes(status)) {
    errors.push(`status must be one of: ${VALID_STATUS.join(", ")}`);
  }

  if (priority !== undefined && !VALID_PRIORITY.includes(priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITY.join(", ")}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
}

// Makes sure :id in the URL is a positive whole number
function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Task id must be a positive integer" });
  }

  req.taskId = id;
  next();
}

module.exports = { validateTask, validateId };
