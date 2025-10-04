const pool = require('../db');
const crearCotizacionMinerales = async (req, res) => {
    const { mineral, cotizacion } = req.body;

    try {
        const result = await pool.query(
            'INSERT INTO cotizacion_minerales (mineral, cotizacion) VALUES ($1, $2) RETURNING *',
            [mineral, cotizacion]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creando cotización de minerales:', error);
        res.status(500).json({ error: 'Error creando cotización de minerales' });
    }
};
const obtenerCotizacionesMinerales = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cotizacion_minerales');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error obteniendo cotizaciones de minerales:', error);
        res.status(500).json({ error: 'Error obteniendo cotizaciones de minerales' });
    }
}
const modificarCotizacionMineral = async (req, res) => {
  const { id_cotizacion_minerales } = req.params;
  const { cotizacion } = req.body;

  try {
    const result = await pool.query(
      `UPDATE cotizacion_minerales
       SET cotizacion = $1,
           fecha_actualizacion = NOW()
       WHERE id_cotizacion_minerales = $2
       RETURNING *`,
      [cotizacion, id_cotizacion_minerales]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "❌ Cotización de mineral no encontrada" });
    }

    res.json({
      message: "✅ Cotización modificada correctamente",
      cotizacion: result.rows[0],
    });
  } catch (error) {
    console.error("Error al modificar la cotización de mineral:", error);
    res.status(500).json({ error: "Error al modificar la cotización de mineral" });
  }
};
const borrarCotizacionMineral = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM cotizacion_minerales WHERE id_cotizacion_minerales = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "❌ Cotización de mineral no encontrada" });
    }

    res.json({ message: "✅ Cotización eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar la cotización de mineral:", error);
    res.status(500).json({ error: "Error al eliminar la cotización de mineral" });
  }
};
module.exports = { crearCotizacionMinerales, obtenerCotizacionesMinerales , modificarCotizacionMineral, borrarCotizacionMineral };