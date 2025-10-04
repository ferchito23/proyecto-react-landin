import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap";
import imag6 from '../assets/imag6.jpg'; // Adjust the path as necessary

const Informacion = () => {
    return (
        <Container style={{backgroundColor:'#f0710e', color:'white', width:'100%'}} className="m-0 px-5 ms-0 me-0" fluid>
            <Row>
                <Col className="p-3">
                    <h1 className="fs-1">Operacion Cachitambo</h1>
                    <p className="my-4 fs-5">EL GRUPO MINERO SINCHI WAYRA opera las minas subterráneas más grandes de Bolivia con producción de concentrados de zinc y plomo, con contenidos de plata desarrollando yacimientos mineros de manera sostenible para contribuir al crecimiento de la industria boliviana, a través de una asociación legítima que genere valor para nuestros trabajadores, socios estratégicos, accionistas y el Estado Plurinacional de Bolivia. La mitigación de los impactos ambientales, el desempeño ambiental y su mejoramiento, constituyen un desafío cada vez más importante y un compromiso asumido por el Grupo Minero Sinchi Wayra, así como por su fuerza laboral actual y futura preservando el medio ambiente y apoyando el progreso de las comunidades locales.

                        Todas las operaciones mineras del GRUPO MINERO SINCHI WAYRA son administradas y operadas por personal boliviano..</p>
                </Col>
                <Col>
                    <img src={imag6} className="img-fluid w-100" alt="nuestros servicios"></img>
                </Col>
            </Row>
        </Container>
    );
};

export default Informacion;