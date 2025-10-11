import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Spinner, Alert } from "react-bootstrap";
import "../style.css"; // Aquí pondremos estilos extra

const VerPostulaciones = () => {
  const [postulaciones, setPostulaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPostulaciones = async () => {
      try {
        const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-postulaciones");
        setPostulaciones(response.data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar las postulaciones ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchPostulaciones();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status" />
      </div>
    );

  if (error)
    return (
      <div className="container mt-4">
        <Alert variant="danger">{error}</Alert>
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📋 Lista de Postulaciones</h2>
      <div className="table-responsive">
        <Table striped bordered hover className="align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Celular</th>
              <th>Email</th>
              <th>Convocatoria</th>
              <th>Archivo</th>
            </tr>
          </thead>
          <tbody>
            {postulaciones.length > 0 ? (
              postulaciones.map((p) => (
                <tr key={p.id_postulacion}>
                  <td data-label="Nombre">{p.nombre_postulante}</td>
                  <td data-label="Celular">{p.celular_postulante}</td>
                  <td data-label="Email">{p.email_postulante}</td>
                  <td data-label="Convocatoria">{p.titulo}</td>
                  <td data-label="Archivo">
                    {p.archivo ? (
                      <a
                        href={`https://proyecto-react-landin-backend.onrender.com/files/${p.archivo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-primary"
                      >
                        Descargar
                      </a>
                    ) : (
                      "Sin archivo"
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No hay postulaciones registradas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default VerPostulaciones;
