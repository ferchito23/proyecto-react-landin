import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Col, Row, Container, Spinner } from "react-bootstrap";

const GaleriaGrid = () => {
  const [imagenes, setImagenes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImagenes = async () => {
      try {
        const response = await axios.get("https://proyecto-react-landin-backend.onrender.com/ver-imagen", {
          withCredentials: true,
        });
        // 🔹 Usamos directamente la URL que manda el backend
        setImagenes(response.data);
        console.log("res:", response.data);
      } catch (error) {
        console.error("Error al cargar las imágenes:", error);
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
    <Container className="mt-4">
      <h2 className="mb-4 text-center">🖼️ Galería de Imágenes</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {imagenes.map((img) => (
          <Col key={img.id_imagen}>
            <Card className="shadow-lg h-100">
              <Card.Img
                variant="top"
                src={img.url} // 🔹 URL absoluta enviada por backend
                alt={img.titulo}
                style={{ maxHeight: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{img.titulo}</Card.Title>
                <Card.Text>{img.descripcion}</Card.Text>
              </Card.Body>
              <Card.Footer className="text-muted small d-flex justify-content-between align-items-center">
                <div>
                  Subido: {new Date(img.fecha_subida).toLocaleDateString()} <br />
                  Usuario ID: {img.id_usuario}
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={async () => {
                    if (window.confirm("¿Deseas eliminar esta imagen?")) {
                      try {
                        await axios.delete(`https://proyecto-react-landin-backend.onrender.com/eliminar-imagen/${img.id_imagen}`);
                        // actualizar estado para remover del frontend
                        setImagenes(imagenes.filter((i) => i.id_imagen !== img.id_imagen));
                      } catch (error) {
                        console.error("Error al eliminar imagen:", error);
                      }
                    }
                  }}
                >
                  Borrar
                </button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default GaleriaGrid;