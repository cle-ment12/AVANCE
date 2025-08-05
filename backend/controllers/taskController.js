const Task = require("../models/Task")

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" })
  }
}

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.userId })
    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" })
    }
    res.json(task)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tarea" })
  }
}

exports.createTask = async (req, res) => {
  try {
    const { title, description, materia, fecha, prioridad } = req.body

    const task = new Task({
      title,
      description,
      materia,
      fecha,
      prioridad,
      userId: req.user.userId,
    })

    await task.save()
    res.status(201).json(task)
  } catch (error) {
    res.status(500).json({ error: "Error al crear tarea" })
  }
}

exports.updateTask = async (req, res) => {
  try {
    const { title, description, materia, fecha, prioridad, completed } = req.body

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      {
        title,
        description,
        materia,
        fecha,
        prioridad,
        completed,
        updatedAt: new Date(),
      },
      { new: true },
    )

    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" })
    }

    res.json(task)
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar tarea" })
  }
}

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.userId })

    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" })
    }

    res.json({ message: "Tarea eliminada exitosamente" })
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar tarea" })
  }
}



