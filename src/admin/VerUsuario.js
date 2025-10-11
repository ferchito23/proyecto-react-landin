import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Container, Row, Col, Card } from "react-bootstrap";

const VerUsuario = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [usuarioEdit, setUsuarioEdit] = useState({
    id: "",
    nombre: "",
    ci: "",
    rol: "",
  });

  // Cargar usuarios
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const response = await fetch("https://proyecto-react-landin-backend.onrender.com/ver-usuarios");
        if (!response.ok) {
          throw new Error("Error al obtener usuarios");
        }
        const data = await response.json();
        setUsuarios(data);
      } catch (error) {
        console.error(error);
        alert("Hubo un error al obtener los usuarios");
      }
    };

    fetchUsuarios();
  }, []);

  // Abrir modal con datos del usuario
  const handleShow = (usuario) => {
    setUsuarioEdit({
      id: usuario.id_usuario || "",
      nombre: usuario.nombre || "",
      ci: usuario.ci || "",
      rol: usuario.rol || "",
    });
    setShowModal(true);
  };

  // Cerrar modal
  const handleClose = () => {
    setShowModal(false);
  };

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    setUsuarioEdit({
      ...usuarioEdit,
      [e.target.name]: e.target.value,
    });
  };

  // Guardar cambios en el backend
  const handleSave = async () => {
    if (!usuarioEdit.id) {
      alert("Error: ID de usuario no válido");
      return;
    }

    try {
      const response = await fetch(
        `https://proyecto-react-landin-backend.onrender.com/modificar-usuario/${usuarioEdit.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre: usuarioEdit.nombre,
            ci: usuarioEdit.ci,
            rol: usuarioEdit.rol,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al modificar usuario");
      }

      const updatedUser = await response.json();

      // Actualizar lista con el usuario modificado
      setUsuarios(
        usuarios.map((u) =>
          u.id_usuario === updatedUser.id_usuario ? updatedUser : u
        )
      );

      alert("✅ Usuario modificado correctamente");
      handleClose();
    } catch (error) {
      console.error("Error al modificar usuario:", error);
      alert(`❌ Error: ${error.message}`);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col xs={12} lg={10}>
          <Card className="shadow-lg border-0 rounded-4">
            <Card.Body>
              <h2 className="text-center mb-4 text-primary">Lista de Usuarios</h2>

              <div className="table-responsive">
                <Table striped bordered hover responsive className="align-middle text-center">
                  <thead className="table-dark">
                    <tr>
                      <th>Nombre</th>
                      <th>C.I.</th>
                      <th>Rol</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map((usuario) => (
                      <tr key={usuario.id_usuario}>
                        <td>{usuario.nombre}</td>
                        <td>{usuario.ci}</td>
                        <td>{usuario.rol}</td>
                        <td>
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleShow(usuario)}
                          >
                            ✏️ Modificar
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal para editar usuario */}
      <Modal show={showModal} onHide={handleClose} centered className="rounded-4">
        <Modal.Header closeButton>
          <Modal.Title>Modificar Usuario</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={usuarioEdit.nombre}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>C.I.</Form.Label>
              <Form.Control
                type="text"
                name="ci"
                value={usuarioEdit.ci}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Rol</Form.Label>
              <Form.Select
                name="rol"
                value={usuarioEdit.rol}
                onChange={handleChange}
              >
                <option value="admin">Administrador</option>
                <option value="auxiliar">Auxiliar</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default VerUsuario;
