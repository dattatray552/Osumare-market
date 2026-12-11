const { tasks, getNextTaskId } = require("../data/store");

const SORTABLE_FIELDS = ["id", "title", "status", "priority", "createdAt"];
const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 };

// GET /tasks  ->  supports ?status= &priority= &search= &sortBy= &order= &page= &limit=
function getAllTasks(req, res) {
  const { status, priority, search, sortBy = "id", order = "asc" } = req.query;

  // 1. Pagination values (with safe defaults)
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  if (page < 1 || limit < 1 || limit > 100) {
    return res.status(400).json({ message: "page must be >= 1 and limit must be between 1 and 100" });
  }
  if (!SORTABLE_FIELDS.includes(sortBy)) {
    return res.status(400).json({ message: `sortBy must be one of: ${SORTABLE_FIELDS.join(", ")}` });
  }
  if (order !== "asc" && order !== "desc") {
    return res.status(400).json({ message: "order must be asc or desc" });
  }

  // 2. Filtering
  let result = [...tasks]; // copy so sorting never changes the original array

  if (status) {
    result = result.filter((t) => t.status === status);
  }
  if (priority) {
    result = result.filter((t) => t.priority === priority);
  }
  if (search) {
    const text = String(search).toLowerCase();
    result = result.filter(
      (t) => t.title.toLowerCase().includes(text) || t.description.toLowerCase().includes(text)
    );
  }

  // 3. Sorting
  result.sort((a, b) => {
    let first = a[sortBy];
    let second = b[sortBy];

    // priority is text, so compare using its rank (low < medium < high)
    if (sortBy === "priority") {
      first = PRIORITY_ORDER[first];
      second = PRIORITY_ORDER[second];
    }

    if (first < second) return order === "asc" ? -1 : 1;
    if (first > second) return order === "asc" ? 1 : -1;
    return 0;
  });

  // 4. Pagination (done last, after filter + sort)
  const totalItems = result.length;
  const totalPages = Math.ceil(totalItems / limit) || 1;
  const start = (page - 1) * limit;
  const data = result.slice(start, start + limit);

  res.status(200).json({
    data,
    pagination: { page, limit, totalItems, totalPages },
  });
}

// GET /tasks/:id
function getTaskById(req, res) {
  const task = tasks.find((t) => t.id === req.taskId);

  if (!task) {
    return res.status(404).json({ message: `Task with id ${req.taskId} not found` });
  }

  res.status(200).json(task);
}

// POST /tasks
function createTask(req, res) {
  const { title, description, status = "pending", priority = "medium" } = req.body;
  const now = new Date().toISOString();

  const newTask = {
    id: getNextTaskId(),
    title: title.trim(),
    description: description.trim(),
    status,
    priority,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
}

// PUT /tasks/:id
function updateTask(req, res) {
  const task = tasks.find((t) => t.id === req.taskId);

  if (!task) {
    return res.status(404).json({ message: `Task with id ${req.taskId} not found` });
  }

  const { title, description, status, priority } = req.body;

  task.title = title.trim();
  task.description = description.trim();
  // keep the old value if the client did not send these two
  task.status = status || task.status;
  task.priority = priority || task.priority;
  task.updatedAt = new Date().toISOString();

  res.status(200).json(task);
}

// DELETE /tasks/:id
function deleteTask(req, res) {
  const index = tasks.findIndex((t) => t.id === req.taskId);

  if (index === -1) {
    return res.status(404).json({ message: `Task with id ${req.taskId} not found` });
  }

  const [removed] = tasks.splice(index, 1);
  res.status(200).json({ message: "Task deleted", task: removed });
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
