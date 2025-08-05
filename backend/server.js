const express = require("express")
const cors = require("cors")
require("dotenv").config() // Carga las variables de entorno
const connectDB = require("./config/db") // Importa la función de conexión a la DB
const authRoutes = require("./routes/authRoutes") // Importa las rutas de autenticación
const taskRoutes = require("./routes/taskRoutes") // Importa las rutas de tareas

const app = express()
const PORT = process.env.PORT || 3000

// Conexión a MongoDB
connectDB()

// Middleware
app.use(cors())
app.use(express.json())

// Rutas de la API
app.use("/api/auth", authRoutes) // Rutas para registro y login
app.use("/api/tasks", taskRoutes) // Rutas para CRUD de tareas

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
