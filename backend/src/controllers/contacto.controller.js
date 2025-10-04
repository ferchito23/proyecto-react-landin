//const contacto = async (req, res) => {
   // res.send('Pinguis');
//}
const pool = require('../db');
const contacto = async (req, res) =>{
    const { nombre, email, mensaje } = req.body;

  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
  
    const result = await pool.query(
      'INSERT INTO contacto (nombre, email, mensaje) VALUES ($1, $2, $3) RETURNING *',
      [nombre, email, mensaje]
    );

    res.status(201).json({ message: 'mensaje enviado con exito', contacto: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') { // código de error de clave duplicada
      res.status(400).json({ error: 'El correo ya está registrado' });
    } else {
      res.status(500).json({ error: 'Error en el servidor' });
    }
  }
}
module.exports = { contacto };