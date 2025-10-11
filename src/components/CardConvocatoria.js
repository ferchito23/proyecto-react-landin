import React,{useState} from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import logo from "../assets/logo.jpg"; // Imagen por defecto
import ModalPostulacion from "./ModalPostulacion";

function CardConvocatoria({
  convocatoria,      // objeto completo de la convocatoria desde la DB
  imageSrc,          // imagen opcional para mostrar en el card
  onPostular,        // función para manejar postulación
  imageAlt = "Card image",
  width = "18rem",
  height = "100",
  backendUrl = "https://proyecto-react-landin-backend.onrender.com/files" // URL base para archivos
}) {

  // Construir URL pública del archivo si existe
 /*/ const archivoUrl = convocatoria.archivo
    ? `${backendUrl}/${convocatoria.archivo.split("/").pop()}`
    : null;/*/
  const archivoUrl = `${backendUrl}/${convocatoria.archivo.split("/").pop()}`;
  const [showModal, setShowModal] = useState(false);

  return (
   <div>
     <Card style={{ width, marginBottom: "1rem" }}>
      <Card.Img
        variant="top"
        src={imageSrc || logo} 
        alt={imageAlt}
        style={{ height, objectFit: "cover" }}
      />
      <Card.Body>
        {convocatoria.titulo && <Card.Title>{convocatoria.titulo}</Card.Title>}
        {convocatoria.descripcion && <Card.Text>{convocatoria.descripcion}</Card.Text>}
        {archivoUrl && (
          <div className="mb-2">
            <a href={archivoUrl} target="_blank" rel="noopener noreferrer">
              Descargar archivo
            </a>
          </div>
        )}
        {convocatoria.fecha_fin && (
          <Card.Text>
            Fecha de fin: {new Date(convocatoria.fecha_fin).toLocaleDateString()}
          </Card.Text>
        )}
        {onPostular && (
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Postular
          </Button>
        )}
      </Card.Body>
    </Card>
    <ModalPostulacion
        show={showModal}
        handleClose={() => setShowModal(false)}
        convocatoria={convocatoria}
      />
   </div>
  );
}

export default CardConvocatoria;