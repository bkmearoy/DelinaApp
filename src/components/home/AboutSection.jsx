import { Container, Row, Col } from 'react-bootstrap';
import SectionHeader from '../common/SectionHeader';

export default function AboutSection() {
  return (
    <section className="about-section">
      <Container>
        <SectionHeader
          title="About Our Church"
          subtitle="Learn more about our mission and community"
        />
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <img
              src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800"
              alt="Church community"
              className="about-image"
            />
          </Col>
          <Col lg={6}>
            <h3 className="mb-3">Our Mission</h3>
            <p className="text-muted">
              At Delina Church, we are a vibrant community of believers
              committed to spreading the love of Christ. Our mission is to
              worship God, grow in faith, and serve our community with
              compassion and grace.
            </p>
            <p className="text-muted">
              Whether you are a long-time member or visiting for the first
              time, you will find a welcoming place here. We offer a variety
              of ministries, worship services, and community events designed
              to help you grow spiritually and connect with others.
            </p>
            <h5 className="mt-4 mb-3">Service Times</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><strong>Sunday Worship:</strong> 9:00 AM & 11:00 AM</li>
              <li className="mb-2"><strong>Wednesday Bible Study:</strong> 7:00 PM</li>
              <li className="mb-2"><strong>Friday Youth Night:</strong> 6:30 PM</li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
