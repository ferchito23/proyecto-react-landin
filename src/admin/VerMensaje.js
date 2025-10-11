import React, { useEffect, useState } from "react";
import { Table, Container, Spinner, Alert } from "react-bootstrap";

const VerMensaje = () => {
  const [mensajes, setMensajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://proyecto-react-landin-backend.onrender.com/ver-mensajes", {
      credentials: "include", // 🔹 importante para enviar cookies
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los mensajes");
        return res.json();
      })
      .then((data) => setMensajes(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`https://proyecto-react-landin-backend.onrender.com/eliminar-mensaje/${id}`, {
        method: "DELETE",
        credentials: "include", // 🔹 si tu backend requiere token/cookies
      });

      if (!res.ok) throw new Error("Error al eliminar mensaje");

      // 🔹 Actualizar la lista en el front
      setMensajes((prev) => prev.filter((m) => m.id_contacto !== id));
    } catch (err) {
      console.error("Error eliminando mensaje:", err);
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">📩 Lista de Mensajes</h2>

      {/* Estado de carga */}
      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" role="status" />
          <p className="mt-2">Cargando mensajes...</p>
        </div>
      )}

      {/* Estado de error */}
      {error && (
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      )}

      {/* Tabla responsiva */}
      {!loading && !error && (
        <div className="table-responsive">
          <Table striped bordered hover responsive="md">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Contenido</th>
                <th>Fecha de Envío</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {mensajes.length > 0 ? (
                mensajes.map((mensaje) => (
                  <tr key={mensaje.id_contacto}>
                    <td>{mensaje.id_contacto}</td>
                    <td>{mensaje.nombre}</td>
                    <td>{mensaje.email}</td>
                    <td style={{ maxWidth: "300px", wordWrap: "break-word" }}>
                      {mensaje.mensaje}
                    </td>
                    <td>
                      {new Date(mensaje.fecha_envio).toLocaleString("es-BO")}
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(mensaje.id_contacto)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No hay mensajes disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
};

export default VerMensaje;
