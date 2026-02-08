import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiClock, FiMapPin } from 'react-icons/fi';

export default function CallToAction() {
  return (
    <section className="cta-section">
      <Container>
        <Row className="align-items-center text-center text-md-start">
          <Col md={8}>
            <h2 className="mb-3">Join Us This Sunday</h2>
            <p className="mb-1">
              <FiClock className="me-2" />
              Services at 9:00 AM & 11:00 AM
            </p>
            <p>
              <FiMapPin className="me-2" />
              123 Faith Avenue, City, State 12345
            </p>
          </Col>
          <Col md={4} className="text-md-end mt-3 mt-md-0">
            <Link to="/plans" className="btn btn-church me-2">
              Plan Your Visit
            </Link>
            <Link to="/videos" className="btn btn-church-outline">
              Watch Online
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
