const pool = require('../db');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // carpeta donde se guarda el archivo
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // nombre único
  }
});
const upload = multer({ storage: storage });

const crearPostulacion = async (req, res) => {
  try {
    const { nombre, celular, email, id_convocatoria } = req.body;
    const archivo = req.files[0].path;

    if (!nombre || !celular || !email || !id_convocatoria) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const query = `
      INSERT INTO postulacion (nombre_postulante, celular_postulante, email_postulante, archivo, id_convocatoria)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const values = [nombre, celular, email, archivo, id_convocatoria];

    const result = await pool.query(query, values);
    res.status(201).json({
      message: "Postulación creada con éxito ✅",
      postulacion: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar la postulación ❌" });
  }
};

const VerPostulaciones = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.id_postulacion, 
            p.nombre_postulante, 
            p.celular_postulante, 
            p.email_postulante, 
            p.archivo,
            c.titulo
        FROM postulacion p
        JOIN convocatoria c 
         ON p.id_convocatoria = c.id_convocatoria
        ORDER BY p.fecha_postulacion DESC;`
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las postulaciones ❌" });
  }
}

module.exports = { crearPostulacion, VerPostulaciones };