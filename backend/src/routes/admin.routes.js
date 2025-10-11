const { Router } = require('express');
const router = Router();
const { crearUsuario, verUsuario, modificarUsuario, crearConvocatoria, login, salir, verConvocatoria, borrarConvocatoria, insertarImagen, verImagen, verMensajes } = require('../controllers/admin.controller');
const { verificarToken, verificarSesion } = require('../middleware/auth.middleware');
const { crearLey, verLeyes, modificarLey, borrarLey } = require('../controllers/leyes.controller');
const { crearCotizacion, VerCotizacion, verCotizacionMinerales, borrarCotizacion } = require('../controllers/cotizacion.controller');
const { crearCotizacionMinerales, obtenerCotizacionesMinerales, modificarCotizacionMineral, borrarCotizacionMineral } = require('../controllers/minerales.controller');
const { crearPostulacion, VerPostulaciones } = require('../controllers/postulaciones.controller');
const { eliminarImagen } = require('../controllers/imagenes.controller');
const { borrarMensaje } = require('../controllers/mensajes.controller');
const upload = require('../middleware/upload.middleware');
const { checkAuth } = require('../controllers/auth.controller');



router.post('/login', login);
router.post('/logout', salir);

router.post('/api/crear-usuario',  crearUsuario)
router.get('/ver-usuarios', verUsuario)
router.put('/modificar-usuario/:id_usuario', modificarUsuario)
router.post('/crear-convocatoria', upload.any(), crearConvocatoria);
router.delete('/borrarConvocatoria/:id', borrarConvocatoria);
router.post('/insertar-imagen', verificarSesion, insertarImagen);
router.get('/ver-mensajes', verMensajes);
router.delete('/eliminar-mensaje/:id', borrarMensaje);
router.post('/crear-cotizacion-minerales', crearCotizacionMinerales);
router.post('/crear-ley', crearLey);
router.get('/ver-leyes', verLeyes);
router.put("/modificar-leyes/:id", modificarLey);
router.delete("/borrar-leyes/:id", borrarLey);
router.get('/ver-postulaciones', VerPostulaciones);

router.get('/ver-imagen', verImagen);
router.delete('/eliminar-imagen/:id', eliminarImagen);

router.get('/ver-convocatoria',  verConvocatoria);
router.post('/crear-postulacion', upload.any(), crearPostulacion);
router.post('/crear-cotizacion', crearCotizacion);
router.get('/ver-cotizacion', VerCotizacion);
router.delete('/borrarCotizacion/:id_cotizacion', borrarCotizacion);

router.get('/ver-cotizacion-minerales', obtenerCotizacionesMinerales);
router.get('/ver-cotizacion-minerales',  verCotizacionMinerales);
router.put("/modificar-cotizacion/:id_cotizacion_minerales", modificarCotizacionMineral);
router.delete("/eliminar-cotizacion/:id", borrarCotizacionMineral);



module.exports = router;
