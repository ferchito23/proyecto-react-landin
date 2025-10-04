const express = require('express');
const router = express.Router();
// const { obtenerCotizaciones } = require('../scrapers/cotizaciones'); // si haces scraping

router.get('/', async (req, res) => {
  try {
    // const data = await obtenerCotizaciones();
    // res.json(data);

    // Placeholder temporal:
    res.json([
      { mineral: 'Zinc', precio: '1,27' },
      { mineral: 'Plomo', precio: '0,88' },
      { mineral: 'Plata', precio: '37,78' },
    ]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al obtener cotizaciones' });
  }
});

module.exports = router;