const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000
const JWT_SECRET = process.env.JWT_SECRET || "tu_clave_secreta_super_segura"

// Middleware
app.use(cors())
app.use(express.json())

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || "mongodb://mongo:27017/esii_app", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Conectado a MongoDB"))
.catch(err => console.error("Error al conectar a MongoDB:", err));

// Modelos
const User = mongoose.model("User", {
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

const Task = mongoose.model("Task", {
  title: { type: String, required: true },
  description: { type: String },
  materia: { type: String }, // Nuevo campo
  fecha: { type: Date },     // Nuevo campo
  prioridad: { type: String, enum: ['Alta', 'Media', 'Baja'], default: 'Media' }, // Nuevo campo
  completed: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"]
  const token = authHeader && authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json({ error: "Token de acceso requerido" })
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Token inválido" })
    }
    req.user = user
    next()
  })
}

// AUTENTICACIÓN - Registro
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return res.status(400).json({ error: "Usuario o email ya existe" })
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10)

    // Crear usuario
    const user = new User({
      username,
      email,
      password: hashedPassword,
    })

    await user.save()

    // Generar token
    const token = jwt.sign({ userId: user._id, username: user.username }, JWT_SECRET)

    res.status(201).json({
      message: "Usuario registrado exitosamente",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" })
  }
})

// AUTENTICACIÓN - Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body

    // Buscar usuario
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ error: "Credenciales inválidas" })
    }

    // Verificar contraseña
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(400).json({ error: "Credenciales inválidas" })
    }

    // Generar token
    const token = jwt.sign({ userId: user._id, username: user.username }, JWT_SECRET)

    res.json({
      message: "Login exitoso",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" })
  }
})

// CRUD TAREAS

// GET - Obtener todas las tareas del usuario
app.get("/api/tasks", authenticateToken, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" })
  }
})

// GET - Obtener una tarea específica
app.get("/api/tasks/:id", authenticateToken, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.userId })
    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" })
    }
    res.json(task)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tarea" })
  }
})

// POST - Crear nueva tarea
app.post("/api/tasks", authenticateToken, async (req, res) => {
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
})

// PUT - Actualizar tarea
app.put("/api/tasks/:id", authenticateToken, async (req, res) => {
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
})

// DELETE - Eliminar tarea
app.delete("/api/tasks/:id", authenticateToken, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.userId })

    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" })
    }

    res.json({ message: "Tarea eliminada exitosamente" })
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar tarea" })
  }
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})

