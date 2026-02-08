import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiFacebook, FiYoutube, FiInstagram, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer-church">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5>Delina Church</h5>
            <p className="small">
              A place of worship, community, and spiritual growth.
              Join us as we walk together in faith.
            </p>
            <div className="d-flex gap-3 fs-5">
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" aria-label="YouTube"><FiYoutube /></a>
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
            </div>
          </Col>

          <Col md={4} className="mb-4 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/">Home</Link></li>
              <li className="mb-2"><Link to="/videos">Videos</Link></li>
              <li className="mb-2"><Link to="/plans">Plans & Events</Link></li>
            </ul>
          </Col>

          <Col md={4}>
            <h5>Contact Us</h5>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <FiMapPin className="me-2" /> 123 Faith Avenue, City, State 12345
              </li>
              <li className="mb-2">
                <FiPhone className="me-2" /> (555) 123-4567
              </li>
              <li className="mb-2">
                <FiMail className="me-2" /> info@delinachurch.org
              </li>
            </ul>
          </Col>
        </Row>

        <div className="footer-bottom text-center">
          <small>&copy; {new Date().getFullYear()} Delina Church. All rights reserved.</small>
        </div>
      </Container>
    </footer>
  );
}
