const express = require("express");
const controller = require("../controllers/taskController");
const { validateTask, validateId } = require("../middleware/validateTask");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Reading is public
router.get("/", controller.getAllTasks);
router.get("/:id", validateId, controller.getTaskById);

// Changing data needs a login token
router.post("/", authenticate, validateTask, controller.createTask);
router.put("/:id", authenticate, validateId, validateTask, controller.updateTask);
router.delete("/:id", authenticate, validateId, controller.deleteTask);

module.exports = router;
