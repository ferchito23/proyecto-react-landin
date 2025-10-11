import React from "react";
import Banner from "./Banner";
import CardConvocatoria from "./CardConvocatoria";
import { Col, Row } from "react-bootstrap";
import imag19 from "../assets/imag19.png";
import "../style.css";

const Convocatorias = () => {
  const [convocatorias, setConvocatorias] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchConvocatorias = async () => {
      try {
        const res = await fetch("https://proyecto-react-landin-backend.onrender.com/ver-convocatoria", {
          credentials: "include",
        });
        const data = await res.json();

        if (Array.isArray(data)) {
          setConvocatorias(data);
        } else {
          console.error("Formato inesperado de convocatorias:", data);
        }
      } catch (err) {
        console.error("Error al cargar convocatorias:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConvocatorias();
  }, []);

  const handlePostular = (id) => {
    console.log("Postular a convocatoria con ID:", id);
    // Aquí puedes redirigir a un formulario o llamar a tu API
  };

  return (
    <div className="fondo-convocatoria">
      <Banner text="Convocatorias" backgroundImage={imag19} />
      <div className="fondo-color-convocatoria p-4">
        {loading ? (
          <p className="text-center text-white">Cargando convocatorias...</p>
        ) : convocatorias.length === 0 ? (
          <p className="text-center text-white">No hay convocatorias disponibles</p>
        ) : (
          <Row>
            {convocatorias.map((conv) => (
              <Col key={conv.id_convocatoria} md={4} className="mb-4">
                <CardConvocatoria
                  convocatoria={conv}
                  onPostular={handlePostular}
                />
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default Convocatorias;