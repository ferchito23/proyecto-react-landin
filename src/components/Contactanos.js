import React, { useState } from "react";
import axios from "axios";
import { Image } from "react-bootstrap";
import imag9 from '../assets/imag9.jpg';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Banner from "./Banner";
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Contactanos() {
    const [form, setForm] = useState({
        nombre: "",
        email: "",
        mensaje: "",
    });
    const [mensaje, setMensaje] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("https://proyecto-react-landin-backend.onrender.com/contacto", form);
            setMensaje(res.data.message || "Mensaje enviado con éxito");
            setForm({ nombre: "", email: "", mensaje: "" });
        } catch (err) {
            setMensaje(
                err.response?.data?.error || "Hubo un error al enviar el mensaje"
            );
        }
    };

    return (
        <div className="contactanos-container fondo-imagen">
            <Banner text="Contáctanos" backgroundImage={imag9} />

            <Row className="py-5 px-3 justify-content-center fondo-color">
                <h1 className="text-center my-3">Contáctanos</h1>
                <p className="text-center mb-3">
                    Estamos aquí para ayudarte. Completa el formulario y nos pondremos en
                    contacto contigo.
                </p>

                {/* Información de contacto */}
                <Col xs={12} md={6} className="mb-4">
                    <h2>CONTACTO</h2>
                    <h3>Potosí</h3>
                    <p>
                        <i className="bi bi-geo-alt-fill me-2"></i>Dirección: Operacion Cachitambo
                    </p>
                    <p>
                        <i className="bi bi-whatsapp me-2"></i>Teléfono: 6245487
                    </p>
                </Col>

                {/* Formulario */}
                <Col xs={12} md={6}>
                    <h2>Contáctanos</h2>
                    <form className="mt-3" onSubmit={handleSubmit}>
                        <div className="mb-3 px-5">
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                className="custom-input"
                                required
                                placeholder="Nombre completo"
                                value={form.nombre}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3 px-5">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="custom-input"
                                required
                                placeholder="Correo Electrónico"
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3 px-5">
                            <textarea
                                id="mensaje"
                                name="mensaje"
                                className="custom-input"
                                rows="4"
                                required
                                placeholder="Escribe tu mensaje aquí..."
                                value={form.mensaje}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Enviar
                        </button>
                    </form>

                    {/* Mensaje de respuesta */}
                    {mensaje && <p className="mt-3 text-success">{mensaje}</p>}
                </Col>
            </Row>
        </div>
    );
}

export default Contactanos;