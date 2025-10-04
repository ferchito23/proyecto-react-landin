import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Mapa from '../components/Mapa';
import logo from '../assets/logo.jpg';
import '../style.css'; // Import your CSS file

function Footer() {
  return (
    <Container style={{color:'white', backgroundColor:'#38393b'}} fluid>
      <Row>
        <Col>
          <h4 className="m-3 fs-2" style={{fontFamily: 'Impact'}}>
            LA EMPRESA
          </h4>
          <hr></hr>
          <img src={logo} alt="Logo" className="img-fluid" />
        </Col>
        <Col>
          <div>
            <h4 className="m-3 fs-2" style={{fontFamily: 'Impact'}}>
              NUESTRAS OFICINAS POTOSÍ
            </h4>
            <hr></hr>
            <p className='fs-5'>Cachitambo</p>
            <p className='fs-5'>T:(591-2)6223548</p>
            <p className='fs-5'>Email:info@cachitambo.com</p>
          </div>
        </Col>
        <Col>
          <div>
            <h4 className="m-3 fs-2" style={{fontFamily: 'Impact'}}>
              UBICACIÓN
            </h4>
            <hr></hr>
            <Mapa />
          </div>
        </Col>
      </Row>
      <Row className="text-center mt-3">
        <Col>
          <h4 className="m-3 fs-2" style={{fontFamily: 'Impact'}}>REDES SOCIALES</h4>
          <hr></hr>
          <Button variant="link" href="https://www.facebook.com/OperacionCachitambo" target="_blank" className='text-decoration-none'>
            <i className="bi bi-facebook"></i> Facebook
          </Button>
          <Button variant="link" href="https://www.instagram.com/operacioncachitambo/" target="_blank" className='text-decoration-none'>
            <i className="bi bi-instagram"></i> Instagram
          </Button>
          <Button variant="link" href="https://www.youtube.com/@operacioncachitambo" target="_blank" className='text-decoration-none'>
            <i className="bi bi-youtube"></i> YouTube
          </Button>
        </Col>
        </Row>
      <Row className="text-center mt-3">
        <Col>
          <p>© 2023 Operación Cachitambo. Todos los derechos reservados.</p>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;