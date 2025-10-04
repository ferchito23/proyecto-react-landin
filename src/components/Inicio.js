import React, { useEffect } from "react";
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import Slides from './Slides';
import imag2 from '../assets/imag2.jpeg';
import imag3 from '../assets/imag3.jpeg';
import imag1 from '../assets/imag1.jpeg'; 
import imag6 from '../assets/imag6.jpg'; 
import Ubicacion from "./Ubicacion";
import Contacto from "./Contacto";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/inicio.css"; // Estilos personalizados

const Inicio = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div>
            {/* Carrusel con animación */}
            <Carousel fade interval={3000} data-aos="fade-up">
                <Carousel.Item>
                    <Slides text="First slide" src={imag2} alt="First Slide" />
                    <Carousel.Caption className="bg-dark bg-opacity-50 p-3 rounded">
                        <h2 className='titulo'>Operación Cachitambo</h2>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <Slides src={imag3} alt="Second Slide" />
                    <Carousel.Caption className="bg-dark bg-opacity-50 p-3 rounded">
                        <h3>Tres años trabajando en Potosí</h3>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <Slides src={imag1} alt="Third Slide" />
                    <Carousel.Caption className="bg-dark bg-opacity-50 p-3 rounded">
                        <h3></h3>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>

            {/* Sección descripción */}
            <Container 
                fluid 
                className="descripcion text-light px-4 py-5"
                data-aos="fade-right"
            >
                <Row className="align-items-center">
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <h1 className="titulo mb-4">Operación Cachitambo</h1>
                        <p className="texto">
                            La operación Cachitambo, que pertenece a la empresa MINERA LAMBOL S.A., 
                            se consolida como una planta procesadora de minerales moderna y estratégica 
                            en el panorama minero-metalúrgico boliviano. Con una firme visión de crecimiento, 
                            apuesta por la incorporación de tecnología de vanguardia y procesos altamente 
                            eficientes que garantizan calidad, seguridad y sostenibilidad.
                        </p>
                        <p className="texto">
                            Respalda sus actividades con un laboratorio certificado, lo que le permite asegurar 
                            altos estándares en el análisis y control de sus productos, posicionándose como 
                            un referente en el procesamiento de minerales a nivel nacional.
                        </p>
                        <p className="texto">
                            MINERA LAMBOL S.A. impulsa el desarrollo del sector a través de la innovación, 
                            la mejora continua y el fortalecimiento de alianzas estratégicas. Su compromiso 
                            con el medio ambiente y el progreso de las comunidades locales guía cada una 
                            de sus acciones, generando valor para sus trabajadores y clientes.
                        </p>
                    </Col>
                    <Col lg={6} data-aos="fade-left">
                        <img 
                            src={imag6} 
                            className="img-fluid rounded shadow-lg" 
                            alt="nuestros servicios" 
                        />
                    </Col>
                </Row>
            </Container>

            {/* Sección ubicación */}
            <Container fluid className="py-5">
                <Row className="g-4 align-items-center">
                    <Col lg={6} data-aos="zoom-in">
                        <Ubicacion />
                    </Col>
                    <Col lg={6} className="ubicacion p-4 rounded shadow-sm" data-aos="fade-up">
                        <h2 className='titulo mb-4 text-center' style={{color:"#484343ff"}}>Nos Encontramos en</h2>
                        <ul className="lista">
                            <li>Provincia Tomás Frías</li>
                            <li>Municipio Potosí</li>
                            <li>Cantón Manquiri</li>
                            <li>Comunidad Cachi Tambo</li>
                            <li>A 24 Km al sur de Potosí</li>
                            <li>Carretera Potosí - Tarija</li>
                            <li>Altura 4250 m.s.n.m.</li>
                        </ul>
                    </Col>
                </Row>
            </Container>

            {/* Sección contacto */}
            <div data-aos="fade-up">
                <Contacto />
            </div>
        </div>
    );
};

export default Inicio;