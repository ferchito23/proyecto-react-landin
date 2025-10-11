const { tr } = require('framer-motion/client');
const { Pool } = require('pg');

const pool = new Pool({
  user: 'cachitambo_user',      // tu usuario de postgres
  host: 'dpg-d3ksashr0fns73erqdq0-a.oregon-postgres.render.com', // el host de tu base de datos
  database: 'cachitambo',
  password: 'udjTwqg8eec2ID6ArTXcYtffe0Vp1EaA',
  port: 5432,
  ssl: true
});

const testConnection = async () => {
  try {
   const client = await pool.connect();
    const res = await client.query('SELECT version()');
    console.log('Conexión exitosa:', res.rows[0]);
    client.release();
 } catch (err) {
   console.error('Error de conexión a la base de datos:', err);
  }
};

testConnection();
module.exports = pool;