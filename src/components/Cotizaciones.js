import { useEffect, useState } from "react";
import axios from "axios";

export default function Cotizaciones() {
  const [cotizaciones, setCotizaciones] = useState([]);

  useEffect(() => {
    axios.get("https://proyecto-react-landin-backend.onrender.com/api/cotizaciones")
      .then(res => setCotizaciones(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>💰 Cotizaciones de Minerales</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Mineral</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {cotizaciones.map((c, i) => (
            <tr key={i}>
              <td>{c.mineral}</td>
              <td>{c.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}