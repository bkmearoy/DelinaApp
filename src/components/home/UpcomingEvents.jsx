import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import SectionHeader from '../common/SectionHeader';
import LoadingSpinner from '../common/LoadingSpinner';
import { useUpcomingEvents } from '../../hooks/useEvents';

export default function UpcomingEvents() {
  const { events, loading, error } = useUpcomingEvents(3);

  const placeholder = [
    {
      id: '1',
      title: 'Sunday Worship Service',
      description: 'Join us for a powerful time of worship and the Word.',
      date: { toDate: () => new Date(Date.now() + 86400000) },
      location: 'Main Sanctuary',
      category: 'Worship',
    },
    {
      id: '2',
      title: 'Community Outreach',
      description: 'Serving our neighbors with love and compassion.',
      date: { toDate: () => new Date(Date.now() + 86400000 * 3) },
      location: 'Fellowship Hall',
      category: 'Outreach',
    },
    {
      id: '3',
      title: 'Youth Bible Study',
      description: 'A time for young people to explore God\'s Word together.',
      date: { toDate: () => new Date(Date.now() + 86400000 * 5) },
      location: 'Youth Center',
      category: 'Youth',
    },
  ];

  const displayEvents = events.length > 0 ? events : placeholder;

  if (loading) return <LoadingSpinner />;

  return (
    <section className="py-5 bg-light">
      <Container>
        <SectionHeader
          title="Upcoming Events"
          subtitle="Don't miss what's happening at Delina Church"
        />
        {error && (
          <p className="text-center text-muted mb-4">
            Showing sample events. Connect Firebase to see live data.
          </p>
        )}
        <Row className="g-4">
          {displayEvents.map((event) => {
            const eventDate = event.date?.toDate
              ? event.date.toDate()
              : new Date(event.date);
            return (
              <Col md={4} key={event.id}>
                <Card className="card-church h-100">
                  <Card.Body>
                    <span className="badge bg-primary mb-2">
                      {event.category}
                    </span>
                    <Card.Title>{event.title}</Card.Title>
                    <Card.Text className="text-muted small">
                      {event.description}
                    </Card.Text>
                    <div className="text-muted small mt-auto">
                      <div className="mb-1">
                        <FiCalendar className="me-1" />
                        {eventDate.toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                      <div>
                        <FiMapPin className="me-1" />
                        {event.location}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
        <div className="text-center mt-4">
          <Link to="/plans" className="btn btn-church">
            View All Events
          </Link>
        </div>
      </Container>
    </section>
  );
}
