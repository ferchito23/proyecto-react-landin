const { Router } = require('express');
const router = Router();
const pool = require('../db');
const { contacto } = require('../controllers/contacto.controller');


router.post('/contacto',contacto)
module.exports = router;