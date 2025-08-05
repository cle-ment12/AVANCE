const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb://mongo:27017/esii_app", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log(`MongoDB Conectado: ${conn.connection.host}`)
  } catch (error) {
    console.error(`Error al conectar a MongoDB: ${error.message}`)
    process.exit(1) // Salir del proceso con fallo
  }
}

module.exports = connectDB


