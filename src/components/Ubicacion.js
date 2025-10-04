import React from "react";
import { Container, Image } from "react-bootstrap";
import '../../src/style.css';
import imag8 from '../assets/imag8.jpg'; // Adjust the path as necessary

const Ubicacion = () => {
    return (
        <Container>
            <h2 className="text-start my-4">UBICACION <br /> Operación Cachitambo</h2>
            <div className="hotspot-container">

                <Image src={imag8} alt="Mapa" className="hotspot-image" fluid />

                <a href="https://share.google/uSHu4msYkmcb634qP" className="hotspot" style={{ width: '30px', height: '30px' }}>
                    <i className="bi bi-minecart-loaded"></i>
                    <div className="tooltip">
                        Operacion CachitamboPotosi
                    </div>
                </a>
            </div>
        </Container>

    );
};

export default Ubicacion;
