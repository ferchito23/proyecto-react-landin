const pool = require('../db');
const jwt = require('jsonwebtoken');
const borrarMensaje = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "DELETE FROM contacto WHERE id_contacto = $1 RETURNING *",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Contacto no encontrado" });
        }

        res.json({ message: "Contacto eliminado correctamente" });
    } catch (error) {
        console.error("Error al eliminar contacto:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}

module.exports = {
    borrarMensaje
}