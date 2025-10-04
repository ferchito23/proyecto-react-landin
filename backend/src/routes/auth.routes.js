const { Router } = require('express');
const { login, checkAuth, logout } = require('../controllers/auth.controller');

const router = Router();

router.post('/login', login);
router.get('/check-auth', checkAuth);
router.post('/logout', logout);

module.exports = router;