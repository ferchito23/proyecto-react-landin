const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');

// Rutas
const adminRoutes = require('./routes/admin.routes.js');
const authRoutes = require('./routes/auth.routes.js');
const cotizacionesRouter = require('./routes/cotizaciones.js');
const contactoRoutes = require("./routes/contactos.routes.js");

const app = express();
const path = require('path');

// 🔹 Middleware base (orden correcto)
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ['http://localhost:3000', 'https://proyecto-react-landin-fronet.onrender.com'],
  credentials: true, // 🔥 permite envío de cookies
}));

// ✅ Si realmente necesitas sesiones (opcional)
app.use(session({
  secret: process.env.SESSION_SECRET || 'mi_secreto_seguro',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax', // 🔹 más flexible para cookies cruzadas
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

// 🔹 Archivos estáticos
app.use('/uploads', express.static("uploads"));
app.use('/files', express.static("./"));

// 🔹 Rutas después de los middlewares base
app.use(authRoutes);
app.use(adminRoutes);
app.use(contactoRoutes);
app.use(cotizacionesRouter);

module.exports = app;
