import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Alert, Container } from "react-bootstrap";
import imag35 from "../assets/imag35.jpg";


const LoginAdmin = () => {
  const [credentials, setCredentials] = useState({ ci: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!credentials.ci || !credentials.password) {
      setError("Por favor complete todos los campos");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://proyecto-react-landin-backend.onrender.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 🔹 Importante: usar cookie
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error de autenticación");
      }

      //console.log("✅ Login exitoso:", data.user);
      localStorage.setItem("token", data.token);
      localStorage.setItem("id_usuario", data.user.id_usuario);
      localStorage.setItem("nombre_usuario", data.user.nombre);
      localStorage.setItem("rol", data.user.rol);
      navigate("/admin/");
    } catch (err) {
      console.error("❌ Error de login:", err);
      setError(err.message || "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundImage: `url(${imag35})`, backgroundSize: "cover" }}>
      <Container
        className="d-flex align-items-center justify-content-center"
        style={{ minHeight: "100vh" }}
      >
        <Card style={{ width: "400px" }} className="p-4 shadow">
          <Card.Body>
            <h2 className="text-center mb-4">Acceso Administrativo</h2>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formUsername">
                <Form.Label>Usuario</Form.Label>
                <Form.Control
                  type="text"
                  name="ci"
                  placeholder="Ingrese su usuario"
                  value={credentials.ci}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Ingrese su contraseña"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                className="w-100 mt-3"
                disabled={loading}
              >
                {loading ? "Verificando..." : "Iniciar Sesión"}
              </Button>

              <Button
                as={Link}
                to="/Inicio"
                variant="danger"
                className="w-100 mt-3"
                disabled={loading}
              >
                Página principal
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default LoginAdmin;