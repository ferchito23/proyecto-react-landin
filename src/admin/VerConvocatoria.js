import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Container, Card, Button } from "react-bootstrap";
import axios from "axios";

const VerConvocatoria = () => {
  const [convocatorias, setConvocatorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchConvocatorias();
  }, []);

  const fetchConvocatorias = () => {
    setLoading(true);
    axios
      .get("https://proyecto-react-landin-backend.onrender.com/ver-convocatoria", { withCredentials: true })
      .then((res) => {
        setConvocatorias(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar convocatorias:", err);
        setError("No se pudieron cargar las convocatorias");
        setLoading(false);
      });
  };

  const handleEliminar = (id) => {
    if (window.confirm("¿Estás seguro que quieres eliminar esta convocatoria?")) {
      axios
        .delete(`https://proyecto-react-landin-backend.onrender.com/borrarConvocatoria/${id}`, { withCredentials: true })
        .then(() => {
          // Actualizar la lista sin recargar toda la página
          setConvocatorias(convocatorias.filter((c) => c.id !== id));
        })
        .catch((err) => {
          console.error("Error al eliminar convocatoria:", err);
          alert("No se pudo eliminar la convocatoria.");
        });
    }
  };

  return (
    <Container className="mt-4">
      <Card className="shadow-lg p-4">
        <h2 className="text-center mb-4">📑 Lista de Convocatorias</h2>

        {loading ? (
          <div className="d-flex justify-content-center my-4">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : error ? (
          <Alert variant="danger" className="text-center">
            {error}
          </Alert>
        ) : convocatorias.length > 0 ? (
          <div className="table-responsive">
            <Table striped bordered hover responsive className="text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Título</th>
                  <th>Descripción</th>
                  <th>Fecha de Fin</th>
                  <th>Archivo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {convocatorias.map((convocatoria) => (
                  <tr key={convocatoria.id}>
                    <td>{convocatoria.titulo}</td>
                    <td style={{ maxWidth: "300px", whiteSpace: "pre-wrap" }}>
                      {convocatoria.descripcion}
                    </td>
                    <td>
                      {convocatoria.fecha_fin
                        ? new Date(convocatoria.fecha_fin).toLocaleDateString()
                        : "No especificada"}
                    </td>
                    <td>
                      {convocatoria.archivo ? (
                        <a
                          href={convocatoria.archivo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline-primary btn-sm"
                        >
                          Ver Archivo
                        </a>
                      ) : (
                        <span className="text-muted">Sin archivo</span>
                      )}
                    </td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleEliminar(convocatoria.id_convocatoria)}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <Alert variant="info" className="text-center">
            No hay convocatorias disponibles
          </Alert>
        )}
      </Card>
    </Container>
  );
};

export default VerConvocatoria;