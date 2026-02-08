import { Container, Row, Col } from 'react-bootstrap';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import SectionHeader from '../common/SectionHeader';

export default function ContactSection() {
  return (
    <section className="contact-section">
      <Container>
        <SectionHeader
          title="Get In Touch"
          subtitle="We'd love to hear from you"
        />
        <Row className="g-4">
          <Col lg={6}>
            <div className="mb-4">
              <div className="d-flex align-items-start mb-3">
                <FiMapPin className="me-3 mt-1 fs-5 text-primary" />
                <div>
                  <h6 className="mb-1">Address</h6>
                  <p className="text-muted mb-0">123 Faith Avenue, City, State 12345</p>
                </div>
              </div>
              <div className="d-flex align-items-start mb-3">
                <FiPhone className="me-3 mt-1 fs-5 text-primary" />
                <div>
                  <h6 className="mb-1">Phone</h6>
                  <p className="text-muted mb-0">(555) 123-4567</p>
                </div>
              </div>
              <div className="d-flex align-items-start mb-3">
                <FiMail className="me-3 mt-1 fs-5 text-primary" />
                <div>
                  <h6 className="mb-1">Email</h6>
                  <p className="text-muted mb-0">info@delinachurch.org</p>
                </div>
              </div>
              <div className="d-flex align-items-start">
                <FiClock className="me-3 mt-1 fs-5 text-primary" />
                <div>
                  <h6 className="mb-1">Office Hours</h6>
                  <p className="text-muted mb-0">Monday – Friday: 9:00 AM – 5:00 PM</p>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={6}>
            <div className="ratio ratio-4x3 rounded overflow-hidden shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4!3d37.77!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzEyLjAiTiAxMjLCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1234567890"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Church Location"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
