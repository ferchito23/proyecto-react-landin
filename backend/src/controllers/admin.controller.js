const pool = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const { url } = require('inspector');


const login = async (req, res) => {
  const { ci, password } = req.body;

  try {
    // 1️⃣ Buscar usuario por CI
    const result = await pool.query(
      "SELECT * FROM usuario WHERE ci = $1",
      [ci]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    const user = result.rows[0];

    // 2️⃣ Verificar contraseña
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // 3️⃣ Generar token JWT
    const token = jwt.sign(
      { id_usuario: user.id_usuario },
      process.env.JWT_SECRET || "tu_clave_secreta",
      { expiresIn: "1h" }
    );

    // 4️⃣ Configurar cookie HttpOnly
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ✅ true en producción, false en localhost
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 60 * 60 * 1000 // 1 hora
    });

    // 5️⃣ Respuesta al frontend
    res.status(200).json({
      message: "Login exitoso",
      user: { 
        id_usuario: user.id_usuario, 
        ci: user.ci, 
        nombre: user.nombre,
        rol: user.rol
      }
    });

  } catch (error) {
    console.error("❌ Error en el login:", error);
    res.status(500).json({ error: "Error en el login" });
  }
};
const salir = (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    secure: false,      // true si estás en producción con HTTPS
    sameSite: "strict",
    maxAge: 0            // Expira inmediatamente
  });
  res.status(200).json({ message: "Sesión cerrada correctamente" });
};
const crearUsuario = async (req, res) => {
  try {
    const { nombre, ci, password, rol } = req.body;

    
    // Hashear la contraseña antes de guardar
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO usuario (nombre, ci, password, rol) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, ci, hashedPassword, rol]
    );

    const nuevoUsuario = result.rows[0];

    // Responder con JSON para Axios
    res.status(201).json(nuevoUsuario);

  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'Error al crear usuario', message: error.message });
  }
};
const verUsuario = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuario');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
};
const modificarUsuario = async (req, res) => {
  const { id_usuario } = req.params;
  const { nombre, ci, rol } = req.body;
  console.log('Datos recibidos para modificar usuario:', { id_usuario, nombre, ci, rol });
  // Validación básica
  if (!id_usuario) {
    return res.status(400).json({ error: 'ID de usuario es requerido' });
  }

  try {
    const result = await pool.query(
      'UPDATE usuario SET nombre = $1, ci = $2, rol = $3 WHERE id_usuario = $4 RETURNING *',
      [nombre, ci, rol, id_usuario]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const usuarioModificado = result.rows[0];
    res.status(200).json(usuarioModificado);
  } catch (error) {
    console.error('Error al modificar usuario:', error);
    res.status(500).json({
      error: 'Error al modificar usuario',
      details: error.message
    });
  }
};
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // carpeta donde se guarda el archivo
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // nombre único
  }
});
const upload = multer({ storage: storage });

// Función para crear convocatoria con subida de archivo
const crearConvocatoria = async (req, res) => {
  try {
    if (!req.files) {
      return res.status(400).json({ message: 'No se subió ningún archivo.' });
    }

    const { titulo, descripcion, fechaLimite } = req.body;
    const archivo = req.files[0].path;
    const idUsuario = req.user.id_usuario;

    const result = await pool.query(
      'INSERT INTO convocatoria (titulo, descripcion, fecha_fin, archivo, id_usuario) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [titulo, descripcion, fechaLimite, archivo, idUsuario]
    );

    res.status(201).json({
      message: 'Convocatoria creada con éxito',
      convocatoria: result.rows[0],
      archivo: archivo
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
const verConvocatoria = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM convocatoria');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error al obtener convocatorias:', error);
    res.status(500).json({ error: 'Error al obtener convocatorias' });
  }
};
const insertarImagen = async (req, res) => {
  upload.single("archivo")(req, res, async (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error al subir el archivo",
        error: err.message,
      });
    }

    try {
      const { titulo, descripcion } = req.body;

      if (!titulo || !descripcion) {
        return res.status(400).json({ message: "Título y descripción son obligatorios" });
      }

      let archivo = req.file ? req.file.path : null; // 🔹 Verificación segura

      // 🔹 Normalizar la ruta (evita los backslashes de Windows)
      if (archivo) {
        archivo = archivo.replace(/\\/g, "/");
      }

      if (!req.user || !req.user.id_usuario) {
        return res.status(401).json({ message: "Usuario no autenticado" });
      }

      const idUsuario = req.user.id_usuario;

      const result = await pool.query(
        `INSERT INTO galeria (titulo, descripcion, ruta_imagen, id_usuario)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [titulo, descripcion, archivo, idUsuario]
      );

      const nuevaImagen = result.rows[0];

      return res.status(201).json({
        message: "Imagen insertada con éxito",
        imagen: nuevaImagen,
      });
    } catch (error) {
      console.error("Error al insertar imagen:", error);
      return res.status(500).json({ error: "Error al insertar imagen" });
    }
  });
};
const verImagen = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM galeria");

    const imagenes = result.rows.map((img) => {
      // 🔹 Normalizar separadores y agregar barra inicial
      let ruta = img.ruta_imagen.replace(/\\/g, "/");
      if (!ruta.startsWith("/")) ruta = "/" + ruta;

      return {
        ...img,
        url: `${req.protocol}://${req.get("host")}${ruta}`, // URL absoluta
      };
    });

    res.status(200).json(imagenes);
    console.log(imagenes, url);
  } catch (error) {
    console.error("Error al obtener imágenes:", error);
    res.status(500).json({ error: "Error al obtener imágenes" });
  }
};

const verMensajes = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM contacto');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error al obtener mensajes:', error);
    res.status(500).json({ error: 'Error al obtener mensajes' });
  }
};
// Eliminar convocatoria por ID
const borrarConvocatoria= async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM convocatoria WHERE id_convocatoria = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Convocatoria no encontrada" });
    }

    res.json({ message: "Convocatoria eliminada correctamente", convocatoria: result.rows[0] });
  } catch (error) {
    console.error("Error al eliminar convocatoria:", error);
    res.status(500).json({ error: "Error al eliminar la convocatoria" });
  }
};
module.exports = { login, crearUsuario, verUsuario, modificarUsuario, crearConvocatoria, salir, verConvocatoria, insertarImagen, verImagen,verMensajes, borrarConvocatoria};