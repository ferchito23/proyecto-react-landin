const express = require('express');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');

// Rutas
const adminRoutes = require('./routes/admin.routes.js');
const authRoutes = require('./routes/auth.routes.js');
const cotizacionesRouter = require('./routes/cotizaciones.js'); // 👈 CommonJS

const contactoRoutes = require ("./routes/contactos.routes.js")
const app = express();
const path = require('path');

app.use(cookieParser());
app.use(cors({
  origin: ['http://localhost:3000', 'https://proyecto-react-landin-fronet.onrender.com'],
  credentials: true,
}));
app.use(express.json());
// Servir archivos estáticos
app.use('/uploads', express.static("uploads"));


// estáticos (descargas)
app.use('/files', express.static("./"));

// rutas API
app.use(adminRoutes);
app.use(authRoutes);
app.use(contactoRoutes);
// sesión (después de parsers/cors suele estar bien)
app.use(session({
  secret: process.env.SESSION_SECRET || 'mi_secreto_seguro',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

module.exports = app;