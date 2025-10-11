import axios from 'axios';

const api = axios.create({
  baseURL: 'https://proyecto-react-landin-backend.onrender.com',
  withCredentials: true, // Para enviar cookies automáticamente
  //headers: {
    //'Content-Type': 'application/json'
  //}
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Error de servidor (4xx, 5xx)
      return Promise.reject({
        message: error.response.data?.message || 'Error en el servidor',
        status: error.response.status
      });
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      return Promise.reject({ message: 'No se pudo conectar al servidor' });
    } else {
      // Error al configurar la petición
      return Promise.reject({ message: 'Error en la configuración de la petición' });
    }
  }
);

export default api;