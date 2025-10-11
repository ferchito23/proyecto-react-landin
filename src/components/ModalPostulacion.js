import React, { useState } from "react";
import { Modal, Button, Form, Alert, Spinner } from "react-bootstrap";
import axios from "axios";

const ModalPostulacion = ({ show, handleClose, convocatoria }) => {
  const [nombre, setNombre] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");
  const [archivo, setArchivo] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!nombre.trim()) {
      setError("Por favor ingrese su nombre.");
      return;
    }
    if (!archivo) {
      setError("Por favor suba su currículum.");
      return;
    }

    const allowedTypes = ["application/pdf", "application/msword", 
                          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowedTypes.includes(archivo.type)) {
      setError("Tipo de archivo no permitido. Solo PDF o Word.");
      return;
    }

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("celular", celular);
    formData.append("email", email);
    formData.append("archivo", archivo);
    formData.append("id_convocatoria", convocatoria.id_convocatoria);

    try {
      setLoading(true);
      const response = await axios.post(
        "https://proyecto-react-landin-backend.onrender.com/crear-postulacion",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setSuccess("Postulación enviada con éxito ✅");
      setNombre("");
      setArchivo(null);
    } catch (err) {
      console.error(err);
      setError("Error al enviar la postulación ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Postulación: {convocatoria.titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Complete el formulario para postularse:</p>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formNombre">
            <Form.Label>Nombre completo</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese su nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formCelular">
            <Form.Label>Celular</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese su celular"
              value={celular}
              onChange={(e) => setCelular(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese su email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formArchivo">
            <Form.Label>Subir tu currículum (PDF o Word)</Form.Label>
            <Form.Control
              type="file"
              onChange={(e) => setArchivo(e.target.files[0])}
            />
          </Form.Group>

          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" /> Enviando...
              </>
            ) : (
              "Enviar postulación"
            )}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalPostulacion;