import { useState } from 'react';
import { Form, Button, ProgressBar, Alert, Row, Col } from 'react-bootstrap';
import { addYoutubeVideo, uploadVideo } from '../../firebase/videoService';

const CATEGORIES = ['Sermon', 'Worship', 'Bible Study', 'Youth', 'Special Event'];

export default function VideoUpload({ onComplete }) {
  const [type, setType] = useState('youtube');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Sermon');
  const [speaker, setSpeaker] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function extractYoutubeId(url) {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUploading(true);

    try {
      if (type === 'youtube') {
        const youtubeId = extractYoutubeId(youtubeUrl);
        if (!youtubeId) {
          setError('Invalid YouTube URL');
          setUploading(false);
          return;
        }
        await addYoutubeVideo({
          title,
          description,
          category,
          speaker,
          youtubeId,
          thumbnailUrl: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
          date: new Date(),
        });
      } else {
        if (!file) {
          setError('Please select a video file');
          setUploading(false);
          return;
        }
        await uploadVideo(
          file,
          { title, description, category, speaker, date: new Date() },
          setProgress
        );
      }

      setSuccess('Video added successfully!');
      setTitle('');
      setDescription('');
      setSpeaker('');
      setYoutubeUrl('');
      setFile(null);
      setProgress(0);
      if (onComplete) onComplete();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="card-church p-4 mb-4">
      <h5 className="mb-3">Add New Video</h5>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label className="fw-bold small">Video Type</Form.Label>
          <div>
            <Form.Check
              inline
              type="radio"
              label="YouTube Link"
              checked={type === 'youtube'}
              onChange={() => setType('youtube')}
            />
            <Form.Check
              inline
              type="radio"
              label="Upload Video"
              checked={type === 'uploaded'}
              onChange={() => setType('uploaded')}
            />
          </div>
        </Form.Group>

        <Row className="g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-bold small">Title</Form.Label>
              <Form.Control
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label className="fw-bold small">Category</Form.Label>
              <Form.Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label className="fw-bold small">Speaker</Form.Label>
              <Form.Control
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="my-3">
          <Form.Label className="fw-bold small">Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        {type === 'youtube' ? (
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold small">YouTube URL</Form.Label>
            <Form.Control
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              required
            />
          </Form.Group>
        ) : (
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold small">Video File</Form.Label>
            <Form.Control
              type="file"
              accept="video/*"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />
          </Form.Group>
        )}

        {uploading && type === 'uploaded' && (
          <ProgressBar
            now={progress}
            label={`${Math.round(progress)}%`}
            className="upload-progress mb-3"
          />
        )}

        <Button
          type="submit"
          className="btn-church"
          disabled={uploading}
        >
          {uploading ? 'Adding...' : 'Add Video'}
        </Button>
      </Form>
    </div>
  );
}
