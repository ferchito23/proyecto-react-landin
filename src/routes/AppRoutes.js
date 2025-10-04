import React from "react";
import { Routes, Route } from "react-router-dom";

//Layouts
import AdminLayout from "../templates/AdminLayout";
import PublicLayout from "../templates/PublicLayout";

//rutas publicas
import Contactanos from "../components/Contactanos";
import Inicio from "../components/Inicio"; // Import Inicio component
import NuestraEmpresa from "../components/NuestraEmpresa"; // Import NuestraEmpresa component
import Convocatorias from "../components/Convocatorias"; // Import Convocatorias component  
import Galeria from "../components/Galeria"; // Import Galeria component
import Servicios from "../components/Servicios"; // Import Servicios component
import Cotizacion from "../components/Cotizacion"; // Import Cotizacion component

// rutas de administrador
import LoginAdmin from "../admin/Login"; // Import LoginAdmin component
import CrearUsuario from "../admin/CrearUsuario"; // Import CrearUsuario component
import VerUsuario from "../admin/VerUsuario"; // Import VerUsuario component
import CrearConvocatoria from "../admin/CrearConvocatoria"; // Import CrearConvocatoria component
import VerConvocatoria from "../admin/VerConvocatoria";
import InsertarImagen from "../admin/InsertarImagen"; // Import InsertarImagen component
import VerImagen from "../admin/VerImagen";
import VerMensaje from "../admin/VerMensaje";
import VerPostulaciones from "../admin/VerPostulaciones";
import CrearLeyes from "../admin/CrearLeyes";
import Leyes from "../admin/Leyes"; // Import Leyes component
import VerCotizacion from "../admin/VerCotizacion"; // Import VerCotizacion component
import CotizacionMinerales from "../admin/CotizacionMinerales"; // Import CotizacionMinerales component
import VerCotizacionMinerales from "../admin/VerCotizacionMinerales";
const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<PublicLayout><Inicio /></PublicLayout>} />
            <Route path="/Inicio" element={<PublicLayout><Inicio /></PublicLayout>} />
            <Route path="/Contactanos" element={<PublicLayout><Contactanos /></PublicLayout>} />
            <Route path="/NuestraEmpresa" element={<PublicLayout><NuestraEmpresa /></PublicLayout>} />
            <Route path="/Convocatorias" element={<PublicLayout><Convocatorias /></PublicLayout>} />
            <Route path="/Galeria" element={<PublicLayout><Galeria /></PublicLayout>} />
            <Route path="/Servicios" element={<PublicLayout><Servicios /></PublicLayout>} />
            <Route path="/Cotizacion" element={<PublicLayout><Cotizacion /></PublicLayout>} />

            {/* Admin Routes */}
            
            <Route path="/login" element={<LoginAdmin></LoginAdmin>}></Route>
            <Route path="/admin/" element={<AdminLayout></AdminLayout>}></Route>
            <Route path="/admin/usuarios/crearUsuario" element={<AdminLayout><CrearUsuario></CrearUsuario></AdminLayout>}></Route>
            <Route path="/admin/verUsuario" element={<AdminLayout><VerUsuario></VerUsuario></AdminLayout>}></Route>
            <Route path="/admin/convocatorias/crear" element={<AdminLayout><CrearConvocatoria></CrearConvocatoria></AdminLayout>}></Route>
            <Route path="/admin/convocatorias" element={<AdminLayout><VerConvocatoria></VerConvocatoria></AdminLayout>}></Route>
            <Route path="/admin/imagenes/insertar" element={<AdminLayout><InsertarImagen></InsertarImagen></AdminLayout>}></Route>  
            <Route path="/admin/imagenes" element={<AdminLayout><VerImagen></VerImagen></AdminLayout>}></Route>
            <Route path="/admin/mensajes" element={<AdminLayout><VerMensaje></VerMensaje></AdminLayout>}></Route>
            <Route path="/admin/postulaciones" element={<AdminLayout><VerPostulaciones></VerPostulaciones></AdminLayout>}></Route>
            <Route path="/admin/crearLeyes" element={<AdminLayout><CrearLeyes></CrearLeyes></AdminLayout>}></Route>
            <Route path="/admin/leyes" element={<AdminLayout><Leyes></Leyes></AdminLayout>}></Route>
            <Route path="/admin/ver-cotizacion" element={<AdminLayout><VerCotizacion></VerCotizacion></AdminLayout>}></Route>
            <Route path="/admin/cotizacion-minerales" element={<AdminLayout><CotizacionMinerales></CotizacionMinerales></AdminLayout>}></Route>
            <Route path="/admin/ver-cotizacion-minerales" element={<AdminLayout><VerCotizacionMinerales></VerCotizacionMinerales></AdminLayout>}></Route>
        </Routes>
    );
}

export default AppRoutes;
