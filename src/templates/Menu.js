import { useState } from 'react';
import { Button, Container, Nav, Navbar, Image, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import '../style.css';

const Menu = () => {
    const [expanded, setExpanded] = useState(false);

    return (
        <Navbar 
            expand="lg" 
            bg="dark" 
            variant="dark" 
            className="menu shadow-sm py-3" 
            expanded={expanded}
            fixed="top"
        >
            <Container fluid className="d-flex justify-content-between align-items-center">
                {/* Logo */}
                <Link to="/Inicio" className="d-flex align-items-center text-decoration-none">
                    <Image src={logo} alt="Logo" width="180" height="50" className="ms-3" />
                </Link>

                {/* Toggle para móvil */}
                <Navbar.Toggle 
                    aria-controls="navbarScroll" 
                    onClick={() => setExpanded(expanded ? false : "expanded")} 
                />

                <Navbar.Collapse id="navbarScroll" className="justify-content-end">
                    <Nav className="text-center">
                        <Nav.Link as={Link} to="/Inicio" className="menu-link mx-3 fs-5" onClick={() => setExpanded(false)}>
                            Inicio
                        </Nav.Link>

                        <NavDropdown 
                            title={<span className="menu-link fs-5">Empresa</span>} 
                            id="empresa-dropdown"
                            className="mx-3"
                        >
                            <NavDropdown.Item as={Link} to="/NuestraEmpresa" className="dropdown-link" onClick={() => setExpanded(false)}>
                                Nuestra Empresa
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/Galeria" className="dropdown-link" onClick={() => setExpanded(false)}>
                                Galería
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/Convocatorias" className="dropdown-link" onClick={() => setExpanded(false)}>
                                Convocatorias
                            </NavDropdown.Item>
                        </NavDropdown>

                        <Nav.Link as={Link} to="/Servicios" className="menu-link mx-3 fs-5" onClick={() => setExpanded(false)}>
                            Servicios
                        </Nav.Link>

                        <Nav.Link as={Link} to="/contactanos" className="menu-link mx-3 fs-5" onClick={() => setExpanded(false)}>
                            Contacto
                        </Nav.Link>

                        <Nav.Link as={Link} to="/Cotizacion" className="menu-link mx-3 fs-5" onClick={() => setExpanded(false)}>
                            Cotización
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Menu;
