import { Card } from 'react-bootstrap';
import { FiUser, FiClock } from 'react-icons/fi';

export default function MinistryCard({ ministry }) {
  return (
    <Card className="card-church h-100">
      {ministry.imageUrl && (
        <Card.Img
          variant="top"
          src={ministry.imageUrl}
          alt={ministry.name}
          style={{ height: '160px', objectFit: 'cover' }}
        />
      )}
      <Card.Body>
        <Card.Title className="h6">{ministry.name}</Card.Title>
        <Card.Text className="text-muted small">
          {ministry.description}
        </Card.Text>
        <div className="text-muted small">
          {ministry.leader && (
            <div className="mb-1">
              <FiUser className="me-1" />
              <strong>Leader:</strong> {ministry.leader}
            </div>
          )}
          {ministry.meetingTime && (
            <div>
              <FiClock className="me-1" />
              {ministry.meetingTime}
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
