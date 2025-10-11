import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Container, Card, Button, Modal, Form } from "react-bootstrap";
import axios from "axios";

const VerCotizacionMinerales = () => {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔹 Estados para el modal
  const [showModal, setShowModal] = useState(false);
  const [cotizacionEdit, setCotizacionEdit] = useState(null);
  const [nuevoValor, setNuevoValor] = useState("");

  // 🔹 Obtener cotizaciones
  const fetchCotizaciones = async () => {
    try {
      const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-cotizacion-minerales");
      setCotizaciones(response.data || []);
    } catch (err) {
      console.error("Error al obtener cotizaciones:", err);
      setError("No se pudieron cargar las cotizaciones ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCotizaciones();
  }, []);

  // 🔹 Abrir modal para modificar
  const handleOpenModal = (cotizacion) => {
    setCotizacionEdit(cotizacion);
    setNuevoValor(cotizacion.cotizacion);
    setShowModal(true);
  };

  // 🔹 Cerrar modal
  const handleCloseModal = () => {
    setShowModal(false);
    setCotizacionEdit(null);
    setNuevoValor("");
  };

  // 🔹 Guardar modificación
  const handleGuardar = async () => {
    if (!nuevoValor || isNaN(nuevoValor)) {
      alert("Debe ingresar un número válido ❌");
      return;
    }

    try {
      await axios.put(`https://proyecto-react-landin-backend.onrender.com/modificar-cotizacion/${cotizacionEdit.id_cotizacion_minerales}`, {
        cotizacion: parseFloat(nuevoValor),
      });
      alert("Cotización modificada ✅");
      fetchCotizaciones();
      handleCloseModal();
    } catch (err) {
      console.error("Error al modificar:", err);
      alert("No se pudo modificar la cotización ❌");
    }
  };

  // 🔹 Eliminar cotización
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta cotización?")) return;

    try {
      await axios.delete(`https://proyecto-react-landin-backend.onrender.com/eliminar-cotizacion/${id}`);
      alert("Cotización eliminada ✅");
      fetchCotizaciones();
    } catch (err) {
      console.error("Error al eliminar:", err);
      alert("No se pudo eliminar la cotización ❌");
    }
  };

  return (
    <Container className="my-5">
      <Card className="shadow-sm">
        <Card.Body>
          <h3 className="text-center mb-4">💰 Cotizaciones de Minerales</h3>

          {loading ? (
            <div className="text-center">
              <Spinner animation="border" role="status" />
              <p>Cargando cotizaciones...</p>
            </div>
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : cotizaciones.length === 0 ? (
            <Alert variant="warning">No hay cotizaciones registradas.</Alert>
          ) : (
            <Table striped bordered hover responsive>
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Mineral</th>
                  <th>Cotización ($us.)</th>
                  <th>Fecha de actualización</th>
                  <th colSpan="2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cotizaciones.map((c) => (
                  <tr key={c.id_cotizacion_minerales}>
                    <td>{c.id_cotizacion_minerales}</td>
                    <td>{c.mineral}</td>
                    <td>{parseFloat(c.cotizacion).toFixed(2)}</td>
                    <td>
                      {new Date(c.fecha_actualizacion).toLocaleString("es-BO", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </td>
                    <td>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleOpenModal(c)}
                      >
                        Modificar
                      </Button>
                    </td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleEliminar(c.id_cotizacion_minerales)}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* 🔹 Modal para modificar */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Modificar Cotización</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Mineral</Form.Label>
              <Form.Control type="text" value={cotizacionEdit?.mineral || ""} disabled />
            </Form.Group>
            <Form.Group className="mt-3">
              <Form.Label>Nueva Cotización ($us.)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                value={nuevoValor}
                onChange={(e) => setNuevoValor(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancelar
          </Button>
          <Button variant="success" onClick={handleGuardar}>
            Guardar cambios
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default VerCotizacionMinerales;
