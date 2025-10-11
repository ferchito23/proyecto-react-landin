import React, { useState } from "react";
import { Form, Button, Alert, Card, Spinner, Container } from "react-bootstrap";
import axios from "axios";

const CrearLeyes = () => {
  const [nombreLey, setNombreLey] = useState("");
  const [valorMaximo, setValorMaximo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [variant, setVariant] = useState("success");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombreLey.trim() || valorMaximo === "" || valorMaximo < 0) {
      setMensaje("⚠️ Complete todos los campos correctamente.");
      setVariant("warning");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("https://proyecto-react-landin-backend.onrender.com/crear-ley", {
        nombre: nombreLey,
        valorMaximo: Number(valorMaximo),
      });

      if (response.status >= 200 && response.status < 300) {
        setMensaje("✅ Ley creada con éxito.");
        setVariant("success");
        setNombreLey("");
        setValorMaximo("");
      } else {
        setMensaje("❌ Error al crear la ley.");
        setVariant("danger");
      }
    } catch (error) {
      console.error("Error al crear la ley:", error);
      setMensaje("❌ Error de conexión con el servidor.");
      setVariant("danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow-lg rounded-3">
        <h2 className="text-center mb-4">📜 Crear Leyes</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formNombreLey" className="mb-3">
            <Form.Label><strong>Nombre de la Ley</strong></Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingresa el nombre de la ley"
              value={nombreLey}
              onChange={(e) => setNombreLey(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="formValorMaximo" className="mb-3">
            <Form.Label><strong>Valor Máximo</strong></Form.Label>
            <Form.Control
              type="number"
              placeholder="Ingresa el valor máximo"
              value={valorMaximo}
              onChange={(e) => setValorMaximo(e.target.value)}
              min={0}
              step={1}
              required
            />
          </Form.Group>

          {mensaje && (
            <Alert variant={variant} className="mt-3 text-center">
              {mensaje}
            </Alert>
          )}

          <div className="d-grid gap-2 mt-3">
            <Button variant="primary" type="submit" disabled={loading} className="fw-bold">
              {loading ? <Spinner size="sm" animation="border" /> : "Crear Ley"}
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
};

export default CrearLeyes;
