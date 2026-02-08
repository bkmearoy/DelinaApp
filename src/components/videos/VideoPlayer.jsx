import { Modal } from 'react-bootstrap';

export default function VideoPlayer({ video, show, onHide }) {
  if (!video) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title className="h5">{video.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0">
        {video.type === 'youtube' ? (
          <div className="ratio ratio-16x9">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
              title={video.title}
              allowFullScreen
              allow="autoplay; encrypted-media"
            />
          </div>
        ) : (
          <video
            src={video.videoUrl}
            controls
            autoPlay
            className="w-100"
            style={{ maxHeight: '70vh' }}
          >
            Your browser does not support video playback.
          </video>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-start">
        <div>
          <p className="mb-1 fw-bold">{video.speaker}</p>
          <p className="mb-0 text-muted small">{video.description}</p>
        </div>
      </Modal.Footer>
    </Modal>
  );
}
