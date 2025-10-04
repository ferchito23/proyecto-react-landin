const pool = require('../db');
const crearLey = async (req, res) => {
    const { nombre, valorMaximo } = req.body;

    try {
        const result = await pool.query(
            'INSERT INTO ley (nombre_ley, valor_maximo) VALUES ($1, $2) RETURNING *',
            [nombre, valorMaximo]
        );
        const nuevaLey = result.rows[0];
        res.status(201).json({
            message: 'Ley creada con éxito',
            ley: nuevaLey
        });
    } catch (error) {
        console.error('Error al crear la ley:', error);
        res.status(500).json({ error: 'Error al crear la ley' });
    }
};
const verLeyes = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM ley');
        res.status(200).json({
            message: 'Leyes obtenidas con éxito',
            leyes: result.rows
        });
    } catch (error) {
        console.error('Error al obtener las leyes:', error);
        res.status(500).json({ error: 'Error al obtener las leyes' });
    }
};
const modificarLey = async (req, res) => {
  const { id } = req.params;
  const { valor_maximo } = req.body;

  try {
    await pool.query(
      "UPDATE ley SET valor_maximo = $1 WHERE id_ley = $2",
      [valor_maximo, id]
    );
    res.json({ message: "Ley actualizada correctamente" });
  } catch (err) {
    console.error("Error al modificar ley:", err);
    res.status(500).json({ message: "Error al modificar ley" });
  }
};
const borrarLey = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM ley WHERE id_ley = $1", [id]);
    res.json({ message: "Ley eliminada correctamente" });
  } catch (err) {
    console.error("Error al eliminar ley:", err);
    res.status(500).json({ message: "Error al eliminar ley" });
  }
};
module.exports = { crearLey, verLeyes, modificarLey, borrarLey };