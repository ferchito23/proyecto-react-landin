const pool = require('../db');
const crearCotizacion = async (req, res) => {
    const {nombre_cliente, telefono_cliente, procedencia_carga, ley_zinc, ley_plomo, ley_plata, descripcion} = req.body;
    console.log(req.body);
    try {
        const result = await pool.query(
            'INSERT INTO cotizacion (nombre_cliente, telefono_cliente, procedencia_carga, ley_zinc, ley_plomo, ley_plata, descripcion) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [nombre_cliente, telefono_cliente, procedencia_carga, ley_zinc, ley_plomo, ley_plata, descripcion]
        );
        const nuevaCotizacion = result.rows[0];
        res.status(201).json({
            message: 'Cotización creada con éxito',
            cotizacion: nuevaCotizacion
        });
    } catch (error) {
        console.error('Error al crear la cotización:', error);
        res.status(500).json({ error: 'Error al crear la cotización' });
    }
};
const VerCotizacion = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cotizacion');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error al obtener las cotizaciones:', error);
        res.status(500).json({ error: 'Error al obtener las cotizaciones' });
    }
};
const verCotizacionMinerales = async (req, res) => {
  try {
    // URL de ejemplo (Bolivia - SENARECOM)
    const url = "https://www.senarecom.gob.bo/requisitos-comercializacion-minerales.php";
    
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    // Array para guardar cotizaciones
    const cotizaciones = [];

    // Selector de tabla o div donde estén los minerales
    // 👉 Ajusta según la estructura real del HTML
    $("table tbody tr").each((i, el) => {
      const columnas = $(el).find("td");
      const mineral = $(columnas[0]).text().trim();
      const precio = parseFloat($(columnas[1]).text().trim());

      if (mineral && !isNaN(precio)) {
        cotizaciones.push({ id: i + 1, mineral, cotizacion: precio });
      }
    });

    res.json(cotizaciones);
  } catch (error) {
    console.error("Error al obtener cotizaciones:", error);
    res.status(500).json({ error: "Error al obtener cotizaciones de minerales" });
  }
};

const borrarCotizacion = async (req, res) => {
  const { id_cotizacion } = req.params;

  try {
    // Ejecutar DELETE en la base de datos
    const result = await pool.query(
      "DELETE FROM cotizacion WHERE id_cotizacion = $1 RETURNING *",
      [id_cotizacion]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "❌ Cotización no encontrada" });
    }

    res.json({ message: "✅ Cotización eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar la cotización:", error);
    res.status(500).json({ error: "Error al eliminar la cotización" });
  }
};
module.exports = { crearCotizacion, VerCotizacion, verCotizacionMinerales, borrarCotizacion};