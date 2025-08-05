const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body

    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return res.status(400).json({ error: "Usuario o email ya existe" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
      username,
      email,
      password: hashedPassword,
    })

    await user.save()

    const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET)

    res.status(201).json({
      message: "Usuario registrado exitosamente",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ error: "Credenciales inválidas" })
    }

    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(400).json({ error: "Credenciales inválidas" })
    }

    const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET)

    res.json({
      message: "Login exitoso",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" })
  }
}


