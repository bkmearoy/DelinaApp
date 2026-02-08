import { Navbar, Nav, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FiHome, FiVideo, FiCalendar } from 'react-icons/fi';

export default function NavigationBar() {
  return (
    <Navbar expand="lg" variant="dark" className="navbar-church" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          Delina Church
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>
              <FiHome className="me-1" /> Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/videos">
              <FiVideo className="me-1" /> Videos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/plans">
              <FiCalendar className="me-1" /> Plans & Events
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
