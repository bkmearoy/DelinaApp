import { Card } from 'react-bootstrap';
import { FiCalendar, FiMapPin, FiClock } from 'react-icons/fi';

export default function EventCard({ event }) {
  const date = event.date?.toDate
    ? event.date.toDate()
    : new Date(event.date);

  return (
    <Card className="card-church h-100">
      {event.imageUrl && (
        <Card.Img
          variant="top"
          src={event.imageUrl}
          alt={event.title}
          style={{ height: '180px', objectFit: 'cover' }}
        />
      )}
      <Card.Body className="d-flex flex-column">
        <span className="badge bg-primary mb-2 align-self-start">
          {event.category}
        </span>
        <Card.Title className="h6">{event.title}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {event.description}
        </Card.Text>
        <div className="text-muted small mt-2">
          <div className="mb-1">
            <FiCalendar className="me-1" />
            {date.toLocaleDateString('en-US', {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </div>
          <div className="mb-1">
            <FiClock className="me-1" />
            {date.toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </div>
          {event.location && (
            <div>
              <FiMapPin className="me-1" />
              {event.location}
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
