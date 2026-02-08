import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1600)',
      }}
    >
      <div className="hero-overlay" />
      <Container className="hero-content">
        <h1>Welcome to Delina Church</h1>
        <p>Experience the love of God in community. Join us for worship, fellowship, and growth.</p>
        <div className="d-flex gap-3 justify-content-center mt-4">
          <Link to="/plans" className="btn btn-church">
            Upcoming Events
          </Link>
          <Link to="/videos" className="btn btn-church-outline">
            Watch Sermons
          </Link>
        </div>
      </Container>
    </section>
  );
}
