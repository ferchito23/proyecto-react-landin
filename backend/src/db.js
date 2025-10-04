const { Pool } = require('pg');

const pool = new Pool({
  user: 'admin',      // tu usuario de postgres
  host: 'localhost', // el host de tu base de datos
  database: 'registro_usuario',
  password: 'admin123',
  port: 5555
});

//const testConnection = async () => {
  //try {
   // const client = await pool.connect();
    //const res = await client.query('SELECT version()');
    //console.log('Conexión exitosa:', res.rows[0]);
    //client.release();
 // } catch (err) {
 //   console.error('Error de conexión a la base de datos:', err);
  //}
//};

//testConnection();
module.exports = pool;