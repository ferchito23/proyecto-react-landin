import React from "react";
import { Container, Row } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";


const Contacto = () => {
    return (
        <Container fluid style={{ backgroundColor: '#f0710e', color: 'white', width: '100%' }} className="m-0 p-5 ms-0 me-0">
            <Row>
                <Col>
                    <h1>¿Necesitas Ayuda?</h1>
                    <p>Contáctanos a través de nuestro formulario de contacto.</p>
                </Col>
                <Col><span></span></Col>
                <Col>
                    <Button size="lg" variant="danger" className="mt-4 mx-5 px-5"><Link className='menu-link' to="/Contactanos">Contáctenos</Link></Button>
                </Col>

            </Row>

        </Container>
    );
};

export default Contacto;
