import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert } from "react-bootstrap";
import axios from "axios"; // ✅ faltaba importar

const VerCotizacion = () => {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCotizaciones = async () => {
      try {
        const response = await fetch("https://proyecto-react-landin-backend.onrender.com/ver-cotizacion");
        if (!response.ok) throw new Error("Error al obtener cotizaciones");
        const data = await response.json();
        setCotizaciones(data);
      } catch (err) {
        console.error(err);
        setError("❌ No se pudieron cargar las cotizaciones.");
      } finally {
        setLoading(false);
      }
    };

    fetchCotizaciones();
  }, []);

  const handleEliminar = (id_cotizacion) => {
    if (window.confirm("¿Estás seguro que quieres eliminar esta cotización?")) {
      axios
        .delete(`https://proyecto-react-landin-backend.onrender.com/borrarCotizacion/${id_cotizacion}`, {
          withCredentials: true,
        })
        .then(() => {
          setCotizaciones(
            cotizaciones.filter((c) => c.id_cotizacion !== id_cotizacion)
          );
        })
        .catch((err) => {
          console.error("Error al eliminar cotización:", err);
          alert("No se pudo eliminar la cotización.");
        });
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status" />
      </div>
    );

  if (error)
    return (
      <div className="container mt-4">
        <Alert variant="danger">{error}</Alert>
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📄 Cotizaciones Registradas</h2>
      <div className="table-responsive">
        <Table
          striped
          bordered
          hover
          className="align-middle text-center"
          style={{ wordWrap: "break-word" }}
        >
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Teléfono</th>
              <th>Procedencia</th>
              <th>Ley Zn</th>
              <th>Ley Pb</th>
              <th>Ley Ag</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cotizaciones.length > 0 ? (
              cotizaciones.map((cotizacion) => (
                <tr key={cotizacion.id_cotizacion}>
                  <td>{cotizacion.id_cotizacion}</td>
                  <td>{cotizacion.nombre_cliente}</td>
                  <td>{cotizacion.telefono_cliente}</td>
                  <td>{cotizacion.procedencia_carga}</td>
                  <td>{cotizacion.ley_zinc}</td>
                  <td>{cotizacion.ley_plomo}</td>
                  <td>{cotizacion.ley_plata}</td>
                  <td>{cotizacion.descripcion}</td>
                  <td>
                    <button
                      onClick={() => handleEliminar(cotizacion.id_cotizacion)}
                      className="btn btn-md btn-danger me-2"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center">
                  No hay cotizaciones registradas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default VerCotizacion;
