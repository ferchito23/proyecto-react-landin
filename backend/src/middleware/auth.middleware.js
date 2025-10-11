const jwt = require('jsonwebtoken');
const { pool } = require('../db.js');



const verificarToken = (req, res, next) => {
  const token = req.cookies?.token; // 🔹 Leer cookie
  if (!token) {
    return res.status(401).json({ message: "No autenticado" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "tu_clave_secreta");
    req.user = decoded; // Ahora tienes id_usuario en req.user
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
  console.log(token);
};

const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: 'No autorizado' });
  }
  next();
};

const verificarSesion = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "No autenticado" });
  }
  next();
};

module.exports = { verificarToken, requireAuth, verificarSesion };