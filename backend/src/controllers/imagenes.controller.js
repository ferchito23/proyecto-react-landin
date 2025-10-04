const pool = require('../db');
const jwt = require('jsonwebtoken');

// DELETE /eliminar-imagen/:id
const eliminarImagen = async (req, res) => {
  const { id } = req.params;

  try {
    // Primero opcional: obtener ruta para eliminar archivo físico
    const result = await pool.query(
      "SELECT ruta_imagen FROM galeria WHERE id_imagen = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Imagen no encontrada" });
    }

    const rutaArchivo = result.rows[0].ruta_imagen;

    // Borrar de la base de datos
    await pool.query("DELETE FROM galeria WHERE id_imagen = $1", [id]);

    // Opcional: borrar archivo físico
    const fs = require("fs");
    if (fs.existsSync(rutaArchivo)) {
      fs.unlinkSync(rutaArchivo);
    }

    res.status(200).json({ message: "Imagen eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar imagen:", error);
    res.status(500).json({ error: "Error al eliminar imagen" });
  }
};

module.exports = {eliminarImagen};