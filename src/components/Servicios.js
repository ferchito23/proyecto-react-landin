import React from "react";
import Banner from "./Banner";
import { Card, Row, Col, Container } from "react-bootstrap";
import { motion } from "framer-motion";
import imag10 from "../assets/imag10.jpg";
import imag23 from "../assets/imag23.jpeg";
import imag24 from "../assets/imag24.jpeg";
import imag25 from "../assets/imag25.jpeg";
import imag26 from "../assets/imag26.jpeg";
import imag27 from "../assets/imag27.jpeg";
import imag28 from "../assets/imag28.jpeg";
import imag29 from "../assets/imag29.jpeg";
import imag30 from "../assets/imag30.jpeg";
import imag31 from "../assets/imag31.jpeg";
import imag32 from "../assets/imag32.jpeg";
import imag33 from "../assets/imag33.jpeg";
import imag34 from "../assets/imag34.jpeg";

const cardHover = {
  scale: 1.05,
  boxShadow: '0 10px 20px rgba(255, 165, 0, 0.5)'
};

const Servicios = () => {
  return (
    <div style={{ backgroundColor: 'rgba(3,8,16,0.8)', color: 'white' }}>
      <Banner text="Servicios" backgroundImage={imag10} />
      <Container className="my-5">
        <h1 className="text-center mb-5" style={{ color: '#FFA500' }}>NUESTROS SERVICIOS</h1>

        {[
          {
            title: 'Compra de Minerales',
            images: [imag23, imag24, imag25, imag26]
          },
          {
            title: 'Concentración de Mineral',
            images: [imag27, imag28, imag29, imag30]
          },
          {
            title: 'Comercialización y Exportación de Concentrado de Minerales',
            images: [imag31, imag32, imag33, imag34]
          }
        ].map((service, idx) => (
          <Card key={idx} className="mb-5" style={{ backgroundColor: '#2c2c2c', border: '1px solid #FFA500' }}>
            <Card.Body>
              <Card.Title className="text-center fs-3" style={{ color: '#FFA500' }}>{service.title}</Card.Title>
            </Card.Body>
            <Row className="g-3 p-3 justify-content-center">
              {service.images.map((img, i) => (
                <Col xs={12} sm={6} md={3} key={i} className="d-flex justify-content-center">
                  <motion.div whileHover={cardHover} style={{ borderRadius: '10px', overflow: 'hidden' }}>
                    <Card.Img variant="top" src={img} className="rounded shadow-sm" />
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Card>
        ))}
      </Container>
    </div>
  );
};

export default Servicios;
