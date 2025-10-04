const pool = require('../db.js');
const bcrypt = require('bcrypt');

const login = async (req, res) => {
  const { ci, password } = req.body;
  
  try {
    const result = await pool.query(
      'SELECT id, ci, rol, password FROM usuario WHERE ci = $1',
      [ci]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    req.session.user = {
      id: user.id,
      ci: user.ci,
      rol: user.rol
    };

    res.json({ 
      message: 'Login exitoso',
      user: {
        id: user.id,
        ci: user.ci,
        rol: user.rol
      }
    });
    
  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ 
      error: 'Error en el servidor',
      message: error.message
    });
  }
};

const checkAuth =  (req, res) => {
  if (req.session.user) {
    return res.json({ isAuthenticated: true, user: req.session.user });
  }
  res.status(401).json({ isAuthenticated: false });
};

const logout = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ error: 'Error al cerrar sesión' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Sesión cerrada correctamente' });
  });
};


module.exports = {
  login,
  checkAuth,
  logout
};