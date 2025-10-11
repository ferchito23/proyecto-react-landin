import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert, Card, Spinner, Container, Row, Col } from "react-bootstrap";

const InsertarImagen = () => {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [archivo, setArchivo] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Manejar selección de archivo + previsualización
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setError("El archivo no debe superar los 5MB");
        return;
      }
      setArchivo(file);
      setPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  // Enviar datos al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("descripcion", descripcion);
      formData.append("id_usuario", localStorage.getItem("id_usuario")); // 🔹 Temporal, reemplazar con ID real del usuario autenticado
      if (archivo) {
        formData.append("archivo", archivo);
      }

      const response = await fetch("http://localhost:4000/insertar-imagen", {
        method: "POST",
        body: formData,
        credentials: "include", // 🔹 si usas cookies/JWT
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al subir la imagen");
      }

      alert("✅ Imagen subida exitosamente");
      navigate("/admin/"); // Redirige al dashboard
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Hubo un error al guardar la imagen");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg p-4">
            <h2 className="text-center mb-4">📤 Insertar Imagen</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="formTitulo" className="mb-3">
                <Form.Label>Título</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ingrese el título"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group controlId="formDescripcion" className="mb-3">
                <Form.Label>Descripción</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Ingrese la descripción"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group controlId="formArchivo" className="mb-3">
                <Form.Label>Archivo Adjunto (Opcional)</Form.Label>
                <Form.Control
                  type="file"
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png"
                />
                <Form.Text muted>
                  Formatos aceptados: JPEG, JPG, PNG (Máx: 5MB)
                </Form.Text>
              </Form.Group>

              {/* Previsualización de la imagen */}
              {preview && (
                <div className="text-center mb-3">
                  <img
                    src={preview}
                    alt="Previsualización"
                    className="img-fluid rounded shadow-sm"
                    style={{ maxHeight: "200px" }}
                  />
                </div>
              )}

              <div className="d-grid">
                <Button variant="primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Subiendo...
                    </>
                  ) : (
                    "Insertar Imagen"
                  )}
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default InsertarImagen;
