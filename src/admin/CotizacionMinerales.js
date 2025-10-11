import React, { useState } from "react";
import { Form, Button, Alert, Card, Spinner } from "react-bootstrap";
import axios from "axios";

const CotizacionMinerales = () => {
  const [mineral, setMineral] = useState("");
  const [cotizacion, setCotizacion] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [variant, setVariant] = useState("success");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!mineral.trim() || !cotizacion.trim()) {
      setMensaje("⚠️ Por favor, completa todos los campos.");
      setVariant("warning");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("https://proyecto-react-landin-backend.onrender.com/crear-cotizacion-minerales", {
        mineral,
        cotizacion,
      });

      if (response.status >= 200 && response.status < 300) {
        setMensaje("✅ Cotización creada exitosamente.");
        setVariant("success");
        setMineral("");
        setCotizacion("");
      } else {
        setMensaje("❌ Error al agregar la cotización.");
        setVariant("danger");
      }
    } catch (error) {
      console.error("Error creando cotización:", error);
      setMensaje("❌ Error de conexión con el servidor.");
      setVariant("danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <Card className="p-4 shadow-lg rounded-3">
        <h2 className="text-center mb-4">💎 Cotización de Minerales</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formMineral" className="mb-3">
            <Form.Label><strong>Mineral</strong></Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese el nombre del mineral"
              value={mineral}
              onChange={(e) => setMineral(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="formCotizacion" className="mb-3">
            <Form.Label><strong>Cotización (USD)</strong></Form.Label>
            <Form.Control
              type="number"
              placeholder="Ingrese la cotización"
              value={cotizacion}
              onChange={(e) => setCotizacion(e.target.value)}
              required
            />
          </Form.Group>

          {mensaje && (
            <Alert variant={variant} className="mt-2 text-center">
              {mensaje}
            </Alert>
          )}

          <div className="d-grid gap-2 mt-3">
            <Button
              variant="primary"
              type="submit"
              disabled={loading}
              className="fw-bold"
            >
              {loading ? <Spinner size="sm" animation="border" /> : "Guardar Cotización"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default CotizacionMinerales;
