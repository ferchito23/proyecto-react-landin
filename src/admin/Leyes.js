import React, { useState, useEffect } from "react";
import { Table, Container, Card, Spinner, Alert, Button, Modal, Form } from "react-bootstrap";
import axios from "axios";

const Leyes = () => {
  const [leyes, setLeyes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 📌 Estado para el modal
  const [showModal, setShowModal] = useState(false);
  const [leySeleccionada, setLeySeleccionada] = useState(null);
  const [nuevoValor, setNuevoValor] = useState("");

  useEffect(() => {
    fetchLeyes();
  }, []);

  const fetchLeyes = async () => {
    try {
      const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-leyes");
      setLeyes(response.data.leyes || []);
    } catch (err) {
      console.error("Error al obtener las leyes:", err);
      setError("❌ Error al cargar las leyes desde el servidor");
    } finally {
      setLoading(false);
    }
  };

  // 📌 Abrir modal
  const abrirModal = (ley) => {
    setLeySeleccionada(ley);
    setNuevoValor(ley.valor_maximo); // precargar
    setShowModal(true);
  };

  // 📌 Guardar modificación
  const guardarModificacion = async () => {
    try {
      await axios.put(`https://proyecto-react-landin-backend.onrender.com/modificar-leyes/${leySeleccionada.id_ley}`, {
        valor_maximo: nuevoValor,
      });

      // Actualizar en frontend
      setLeyes((prev) =>
        prev.map((ley) =>
          ley.id_ley === leySeleccionada.id_ley ? { ...ley, valor_maximo: nuevoValor } : ley
        )
      );

      setShowModal(false);
      setLeySeleccionada(null);
    } catch (err) {
      console.error("Error al modificar:", err);
      setError("❌ No se pudo modificar la ley");
    }
  };

  // 📌 Eliminar ley
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta ley?")) return;
    try {
      await axios.delete(`https://proyecto-react-landin-backend.onrender.com/borrar-leyes/${id}`);
      setLeyes((prev) => prev.filter((ley) => ley.id_ley !== id));
    } catch (err) {
      console.error("Error al eliminar:", err);
      setError("❌ No se pudo eliminar la ley");
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow-lg rounded-3">
        <h2 className="text-center mb-4">📜 Leyes Registradas</h2>
        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner animation="border" />
          </div>
        ) : error ? (
          <Alert variant="danger" className="text-center">{error}</Alert>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Valor Máximo</th>
                <th colSpan="2" className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {leyes.length > 0 ? (
                leyes.map((ley) => (
                  <tr key={ley.id_ley}>
                    <td>{ley.id_ley}</td>
                    <td>{ley.nombre_ley}</td>
                    <td>{ley.valor_maximo}</td>
                    <td className="text-center">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => abrirModal(ley)}
                      >
                        Modificar
                      </Button>
                    </td>
                    <td className="text-center">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleEliminar(ley.id_ley)}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No hay leyes registradas
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Card>

      {/* 📌 Modal para modificar */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Modificar Ley</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {leySeleccionada && (
            <>
              <p><strong>ID:</strong> {leySeleccionada.id_ley}</p>
              <p><strong>Nombre:</strong> {leySeleccionada.nombre_ley}</p>
              <Form.Group>
                <Form.Label>Nuevo Valor Máximo</Form.Label>
                <Form.Control
                  type="number"
                  value={nuevoValor}
                  onChange={(e) => setNuevoValor(e.target.value)}
                />
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="success" onClick={guardarModificacion}>
            Guardar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Leyes;