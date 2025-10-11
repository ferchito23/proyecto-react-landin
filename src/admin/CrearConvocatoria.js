import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const CrearConvocatoria = () => {
    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [fechaLimite, setFechaLimite] = useState("");
    const [archivo, setArchivo] = useState(null);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setArchivo(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("titulo", titulo);
            formData.append("descripcion", descripcion);
            formData.append("fechaLimite", fechaLimite);
            if (archivo) {
                formData.append("archivo", archivo);
            }

            const response = await fetch("https://proyecto-react-landin-backend.onrender.com/crear-convocatoria", {
                method: "POST",
                body: formData,
                credentials: "include",
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Error al crear la convocatoria");
            }

            alert("Convocatoria creada exitosamente ✅");
            navigate("/admin/");
        } catch (error) {
            console.error("Error:", error);
            setError(error.message || "Hubo un error al crear la convocatoria");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4 d-flex justify-content-center">
            <Card className="shadow-lg p-4 w-100" style={{ maxWidth: "700px" }}>
                <Card.Body>
                    <h2 className="text-center mb-4">Crear Convocatoria</h2>
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col xs={12} md={6}>
                                <Form.Group controlId="formTitulo" className="mb-3">
                                    <Form.Label>Título</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Ingrese el título"
                                        value={titulo}
                                        onChange={(e) => setTitulo(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col xs={12} md={6}>
                                <Form.Group controlId="formFechaLimite" className="mb-3">
                                    <Form.Label>Fecha Límite</Form.Label>
                                    <Form.Control
                                        type="date"
                                        value={fechaLimite}
                                        onChange={(e) => setFechaLimite(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group controlId="formDescripcion" className="mb-3">
                            <Form.Label>Descripción</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Ingrese la descripción"
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group controlId="formArchivo" className="mb-3">
                            <Form.Label>Archivo Adjunto (Opcional)</Form.Label>
                            <Form.Control
                                type="file"
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />
                            <Form.Text muted>
                                Formatos aceptados: PDF, Word, JPG, PNG (Máx: 5MB)
                            </Form.Text>
                        </Form.Group>

                        <div className="d-flex justify-content-center">
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4"
                            >
                                {isSubmitting ? "Creando..." : "Crear Convocatoria"}
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    );
};

export default CrearConvocatoria;
