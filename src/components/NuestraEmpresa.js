import React from "react";
import Banner from "./Banner";
import { Container, Row, Col, Card, Image } from "react-bootstrap";
import imag16 from "../assets/imag16.jpeg";
import imag17 from "../assets/imag17.jpg";
import imag38 from "../assets/imag38.jpeg";
import imag41 from "../assets/imag41.jpeg";
import imag42 from "../assets/imag42.jpeg";
import imag43 from "../assets/imag43.jpeg";
import imag44 from "../assets/imag44.jpeg";
import imag45 from "../assets/imag45.jpeg";
import imag46 from "../assets/imag46.jpeg";
import imag47 from "../assets/imag47.jpeg";
import imag48 from "../assets/imag48.jpg";
import imag14 from "../assets/imag14.jpeg";
import imag13 from "../assets/imag13.jpeg";
import imag22 from "../assets/imag22.jpeg";
import imag12 from "../assets/imag12.jpeg";



const cardStyle = {
  transition: "transform 0.3s, box-shadow 0.3s",
  cursor: "pointer",
};

const hoverEffect = {
  transform: "scale(1.05)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
};

const NuestraEmpresa = () => {
    
  const [hoverIndex, setHoverIndex] = React.useState(null);

  const cards = [imag41, imag42, imag43, imag44, imag45, imag46, imag47, imag48];

  return (
    <div>
      <Banner text="Nuestra Empresa" backgroundImage={imag38} />

      {/* Sección Misión y Visión */}
      <Container className="py-5 bg-light">
        <Row className="text-center g-4">
          <Col md={6}>
            <Card className="border-0 shadow-sm p-4" style={{ backgroundColor: "rgba(3, 8, 16, 0.8)", color: "white" }}>
              <Card.Title className="fs-2 fw-bold text-warning">Misión</Card.Title>
              <Card.Text>
                Ser eficientes en la cadena productiva minera, generando oportunidades y apoyando de manera sostenible al progreso del Estado Plurinacional de Bolivia.
              </Card.Text>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="border-0 shadow-sm p-4" style={{ backgroundColor: "rgba(3, 8, 16, 0.8)", color: "white" }}>
              <Card.Title className="fs-2 fw-bold text-warning">Visión</Card.Title>
              <Card.Text>
                Permanecer como una empresa minera sostenible, eficiente y comprometida con el desarrollo del país.
              </Card.Text>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Compromiso Ambiental */}
      <Container fluid className="py-5" style={{ backgroundColor: "#4b4b4b", color: "white" }}>
        <Row className="text-center mb-4">
          <h2 className="fw-bold text-warning">COMPROMISO MEDIO AMBIENTAL</h2>
        </Row>
        <Row className="justify-content-center">
          <Col md={8}>
            <p>
              En Valle Cachitambo asumimos el compromiso de proteger el medio ambiente. Implementamos prácticas sostenibles para reducir impacto, optimizar recursos y promover respeto por el entorno.
            </p>
            <ul className="text-start">
              <li>Procesos responsables que reducen emisiones y residuos.</li>
              <li>Programas de reforestación y recuperación de suelos.</li>
              <li>Cumplimiento de normativa ambiental boliviana.</li>
              <li>Capacitación ambiental continua para nuestro equipo.</li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* Cards Ambientales */}
      <Container className="py-5">
        <Row className="g-4">
          {cards.map((img, index) => (
            <Col xs={12} sm={6} md={3} key={index}>
              <Card
                className="border-0 shadow-sm overflow-hidden"
                style={hoverIndex === index ? { ...cardStyle, ...hoverEffect } : cardStyle}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <Card.Img src={img} alt={`Card ${index}`} />
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Políticas */}
      <Container fluid className="py-5" style={{ backgroundColor: "rgba(3, 8, 16, 0.8)", color: "white" }}>
        <Row className="text-center mb-4">
          <h2 className="fw-bold text-warning">Políticas de Seguridad</h2>
        </Row>
        <Row className="g-4 justify-content-center">
          {[{
            title: "Identificar Peligros",
            text: "Permite anticiparse a riesgos para proteger la integridad de los trabajadores.",
            img: imag14
          }, {
            title: "Capacitar y Motivar",
            text: "Formación y motivación promueven seguridad y compromiso.",
            img: imag13
          }, {
            title: "Fomentar Aprendizaje",
            text: "Analizar incidentes para evitar su repetición.",
            img: imag22
          }, {
            title: "Controlar",
            text: "Garantizar salud laboral y protección ambiental.",
            img: imag12
          }].map((policy, index) => (
            <Col xs={12} sm={6} md={3} key={index}>
              <Card
                className="border-0 shadow-sm text-center p-3"
                style={hoverIndex === index + 8 ? { ...cardStyle, ...hoverEffect } : cardStyle}
                onMouseEnter={() => setHoverIndex(index + 8)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <Card.Img variant="top" src={policy.img} />
                <Card.Body>
                  <Card.Title className="text-warning fw-bold">{policy.title}</Card.Title>
                  <Card.Text>{policy.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Operación Planta Cachitambo */}
      <Container fluid className="py-5" style={{ backgroundColor: "#f0710e", color: "white" }}>
        <Row className="text-center mb-4">
          <h2 className="fw-bold">Operación Planta Cachitambo</h2>
        </Row>
        <Row className="g-4 text-center">
          <Col md={6}>
            <h3 className="fw-bold">FLOTACIÓN</h3>
            <p>
              El mineral es enriquecido mediante flotación diferencial, obteniendo concentrados exportados internacionalmente.
            </p>
            <Image src={imag16} fluid className="rounded shadow" />
          </Col>
          <Col md={6}>
            <h3 className="fw-bold">DEPÓSITO DE COLAS</h3>
            <p>
              Plan de manejo que regula volúmenes de vertido y recicla agua en circuito cerrado.
            </p><br></br>
            <Image src={imag17} fluid className="rounded shadow" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default NuestraEmpresa;
