import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import { Row, Col, Spinner, Container, Card } from "react-bootstrap";
import axios from "axios";
import imag10 from "../assets/imag10.jpg";

const Galeria = () => {
  const [imagenes, setImagenes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImagenes = async () => {
      try {
        const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-imagen", {
          withCredentials: true,
        });
        setImagenes(response.data);
      } catch (error) {
        console.error("Error al cargar imágenes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImagenes();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-4">
        <Spinner animation="border" role="status" />
        <p>Cargando imágenes...</p>
      </div>
    );

  return (
    <div>
      <Banner text="Galeria" backgroundImage={imag10} />
      <h1 className="text-center mt-3">Galería</h1>

      <Container className="m-5">
        <Row xs={1} md={2} lg={3} className="g-4">
          {imagenes.map((img) => (
            <Col key={img.id_imagen}>
              <Card className="shadow-lg h-100">
                <Card.Img
                  variant="top"
                  src={img.url} // ✅ usamos la URL del backend
                  alt={img.titulo}
                  className="img-fluid p-2 rounded"
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{img.titulo}</Card.Title>
                </Card.Body>
                
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Galeria;