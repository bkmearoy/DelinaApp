import { Card } from 'react-bootstrap';
import { FiPlay } from 'react-icons/fi';

function getThumbnail(video) {
  if (video.thumbnailUrl) return video.thumbnailUrl;
  if (video.type === 'youtube' && video.youtubeId) {
    return `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  }
  return 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=400';
}

export default function VideoCard({ video, onSelect }) {
  const date = video.date?.toDate
    ? video.date.toDate()
    : new Date(video.date);

  return (
    <Card
      className="card-church video-card h-100"
      onClick={() => onSelect(video)}
      style={{ cursor: 'pointer' }}
    >
      <div className="position-relative">
        <Card.Img variant="top" src={getThumbnail(video)} alt={video.title} />
        <div className="play-overlay">
          <FiPlay size={48} color="#fff" />
        </div>
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-primary me-2">{video.category}</span>
          {video.type === 'youtube' && (
            <span className="badge bg-danger">YouTube</span>
          )}
        </div>
        <Card.Title className="h6">{video.title}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {video.description?.substring(0, 100)}
          {video.description?.length > 100 ? '...' : ''}
        </Card.Text>
        <div className="text-muted small mt-2">
          {video.speaker && <span className="me-3">{video.speaker}</span>}
          <span>{date.toLocaleDateString()}</span>
        </div>
      </Card.Body>
    </Card>
  );
}
