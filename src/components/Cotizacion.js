import React, { useState, useEffect } from "react";
import { Form, Table, Container, Card, Row, Col, Button, Spinner } from "react-bootstrap";
import axios from "axios";
import Banner from "./Banner";
import imag9 from "../assets/imag49.jpg";

const Cotizacion = () => {
  // Estados del formulario
  const [nombre_cliente, setNombre] = useState("");
  const [telefono_cliente, setTelefono] = useState("");
  const [procedencia_carga, setProcedenciaCarga] = useState("");
  const [ley_zinc, setLeyZinc] = useState(0.0);
  const [ley_plomo, setLeyPlomo] = useState(0.0);
  const [ley_plata, setLeyPlata] = useState(0.0);
  const [descripcion, setDescripcion] = useState("");

  // Leyes y cotizaciones
  const [leyes, setLeyes] = useState([]);
  const [cotizacionesMinerales, setCotizacionesMinerales] = useState([]);
  const [loadingLeyes, setLoadingLeyes] = useState(true);
  const [loadingCotizaciones, setLoadingCotizaciones] = useState(true);

  // Botón "Desconocido"
  const handleDesconocido = () => {
    setLeyZinc(0.0);
    setLeyPlomo(0.0);
    setLeyPlata(0.0);
    setDescripcion("No conoce la ley de su carga");
  };

  // Fetch leyes del backend
  useEffect(() => {
    const fetchLeyes = async () => {
      try {
        const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-leyes");
        const leyesData = response.data.leyes || [];
        setLeyes(leyesData);
      } catch (error) {
        console.error("Error al obtener las leyes:", error);
      } finally {
        setLoadingLeyes(false);
      }
    };
    fetchLeyes();
  }, []);

  // Fetch cotizaciones minerales
  useEffect(() => {
    const fetchCotizaciones = async () => {
      try {
        const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-cotizacion-minerales");
        const cotizacionesData = response.data || [];
        setCotizacionesMinerales(cotizacionesData);
      } catch (error) {
        console.error("Error al obtener las cotizaciones:", error);
      } finally {
        setLoadingCotizaciones(false);
      }
    };
    fetchCotizaciones();
  }, []);

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://proyecto-react-landin-backend.onrender.com/crear-cotizacion", {
        nombre_cliente,
        telefono_cliente,
        procedencia_carga,
        ley_zinc,
        ley_plomo,
        ley_plata,
        descripcion,
      });
      alert("Cotización enviada con éxito ✅");

      // Limpiar formulario
      setNombre("");
      setTelefono("");
      setProcedenciaCarga("");
      setLeyZinc(0.0);
      setLeyPlomo(0.0);
      setLeyPlata(0.0);
      setDescripcion("");

    } catch (error) {
      console.error("Error al crear la cotización:", error);
      alert("Error al enviar la cotización ❌");
    }
  };

  return (
    <Container className="my-5">
      <Banner text="Cotización" backgroundImage={imag9} />
      <Row>
        {/* FORMULARIO */}
        <Col md={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">Solicitar Cotización</h2>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formNombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Ingrese su nombre"
                    value={nombre_cliente}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formTelefono">
                  <Form.Label>Teléfono</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Ingrese su teléfono"
                    value={telefono_cliente}
                    onChange={(e) => setTelefono(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formProcedencia">
                  <Form.Label>Procedencia de carga</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Ingrese la procedencia de carga"
                    value={procedencia_carga}
                    onChange={(e) => setProcedenciaCarga(e.target.value)}
                    required
                  />
                </Form.Group>

                {/* Inputs numéricos para leyes */}
                {loadingLeyes ? (
                  <p>Cargando leyes...</p>
                ) : (
                  leyes.map((ley, index) => {
                    let value = 0.0;
                    let setValue = () => {};
                    if (ley.nombre_ley.toLowerCase().includes("zinc")) {
                      value = ley_zinc;
                      setValue = setLeyZinc;
                    } else if (ley.nombre_ley.toLowerCase().includes("plomo")) {
                      value = ley_plomo;
                      setValue = setLeyPlomo;
                    } else if (ley.nombre_ley.toLowerCase().includes("plata")) {
                      value = ley_plata;
                      setValue = setLeyPlata;
                    }

                    return (
                      <Form.Group className="mb-3" key={index}>
                        <Form.Label>{ley.nombre_ley}</Form.Label>
                        <Form.Control
                          type="number"
                          value={value}
                          min={0}
                          max={ley.valor_maximo} // límite de la DB
                          step={0.01} // 2 decimales
                          onChange={(e) => setValue(parseFloat(e.target.value))}
                        />
                        <Form.Text className="text-muted">
                          Valor máximo permitido: {ley.valor_maximo}
                        </Form.Text>
                      </Form.Group>
                    );
                  })
                )}

                <Form.Group className="mb-3" controlId="formDescripcion">
                  <Form.Label>Descripción (opcional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Escriba detalles adicionales de la carga"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                  />
                </Form.Group>

                <div className="d-flex justify-content-between">
                  <Button variant="secondary" type="button" onClick={handleDesconocido}>
                    Desconocido
                  </Button>
                  <Button variant="primary" type="submit">
                    Enviar Cotización
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Cotizaciones de minerales */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h4 className="text-center mb-3">💰 Cotizaciones de Minerales</h4>
              {loadingCotizaciones ? (
                <Spinner animation="border" role="status" />
              ) : (
                <Table striped bordered hover size="sm" responsive>
                  <thead className="table-primary">
                    <tr>
                      <th>Mineral</th>
                      <th>Cotización ($us.)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cotizacionesMinerales.length > 0 ? (
                      cotizacionesMinerales.map((cotizacion) => (
                        <tr key={cotizacion.id}>
                          <td>{cotizacion.mineral}</td>
                          <td>{cotizacion.cotizacion}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" className="text-center">
                          No hay cotizaciones disponibles
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              )}
              <p className="text-center mt-3">
                <a
                  href="https://www.senarecom.gob.bo/requisitos-comercializacion-minerales.php"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver más cotizaciones
                </a>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cotizacion;