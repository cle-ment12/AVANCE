const express = require("express")
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask } = require("../controllers/taskController")
const authenticateToken = require("../middleware/authMiddleware")

const router = express.Router()

// Todas las rutas de tareas requieren autenticación
router.use(authenticateToken)

router.get("/", getAllTasks)
router.get("/:id", getTaskById)
router.post("/", createTask)
router.put("/:id", updateTask)
router.delete("/:id", deleteTask)

module.exports = router
