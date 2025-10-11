import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import imag35 from "../assets/imag35.jpg";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("https://proyecto-react-landin-backend.onrender.com/logout", {
        method: "POST",
        credentials: "include",
      });
      navigate("/login");
    } catch (err) {
      console.error("Error cerrando sesión:", err);
    }
  };

  // Animaciones con Framer Motion
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div
      style={{
        backgroundImage: `url(${imag35})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Overlay oscuro */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.7)",
        }}
      ></div>

      <Container
        className="d-flex flex-column justify-content-center align-items-center text-white"
        style={{ minHeight: "100vh", position: "relative", zIndex: 2 }}
      >
        {/* Header con animación */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h1 className="fw-bold display-4">⚙️ Panel Administrador</h1>
          <p className="lead">Bienvenido al centro de gestión de la plataforma</p>
        </motion.div>

        {/* Cards animadas */}
        <Row xs={1} md={2} lg={3} className="g-4 w-100">
          {[
            {
              title: "Usuarios",
              text: "Gestiona la creación y visualización de usuarios.",
              buttons: [
                { text: "Crear Usuario", to: "/admin/usuarios/crearUsuario" },
                { text: "Ver Usuarios", to: "/admin/verUsuario" },
              ],
            },
            {
              title: "Convocatorias",
              text: "Gestiona la creación y visualización de convocatorias.",
              buttons: [
                { text: "Crear Convocatoria", to: "/admin/convocatorias/crear" },
                { text: "Ver Convocatorias", to: "/admin/convocatorias" },
                { text: "Ver Postulaciones", to: "/admin/postulaciones" },
              ],
            },
            {
              title: "Imágenes",
              text: "Gestiona la subida y visualización de imágenes.",
              buttons: [
                { text: "Insertar Imagen", to: "/admin/imagenes/insertar" },
                { text: "Ver Imágenes", to: "/admin/imagenes" },
              ],
            },
            {
              title: "Cotizaciones",
              text: "Gestiona la creación y visualización de cotizaciones.",
              buttons: [
                { text: "Ver Cotización de clientes", to: "/admin/ver-cotizacion" },
                { text: "Crear Cotizacion de Minerales", to: "/admin/cotizacion-minerales" },
                { text: "Ver Cotización de Minerales", to: "/admin/ver-cotizacion-minerales" },
              ],
            },
            {
              title: "Leyes de Pureza",
              text: "Visualiza y gestiona las leyes de pureza de mineral.",
              buttons: [
                { text: "Crear Ley", to: "/admin/crearLeyes" },
                { text: "Ver Leyes", to: "/admin/leyes" },
              ],
            },
            {
              title: "Otros",
              text: "Visualiza mensajes, postulaciones y cotizaciones.",
              buttons: [
                { text: "Ver Mensajes", to: "/admin/mensajes" },
              ],
            },
          ].map((item, idx) => (
            <Col key={idx}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: idx * 0.2 }}
              >
                <Card className="h-100 text-center shadow-lg border-0 rounded-4 card-dashboard">
                  <Card.Body>
                    <Card.Title className="fw-bold fs-4">{item.title}</Card.Title>
                    <Card.Text>{item.text}</Card.Text>
                    {item.buttons.map((btn, bIdx) => (
                      <motion.div
                        key={bIdx}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          as={Link}
                          to={btn.to}
                          variant={bIdx === 0 ? "warning" : "outline-light"}
                          className="me-2 mb-2 fw-bold"
                        >
                          {btn.text}
                        </Button>
                      </motion.div>
                    ))}
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Botón de logout con animación */}
        <motion.div
          className="text-center mt-5"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="danger"
            size="lg"
            className="px-4 fw-bold mb-4"
            onClick={handleLogout}
          >
            🚪 Cerrar sesión
          </Button>
        </motion.div>
      </Container>

      {/* Estilos extras */}
      <style>{`
        .card-dashboard {
          background: linear-gradient(145deg, #2c2c2c, #1a1a1a);
          color: white;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-dashboard:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 25px rgba(255, 165, 0, 0.4);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
