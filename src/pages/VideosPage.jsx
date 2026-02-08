import { useState, useMemo } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import SectionHeader from '../components/common/SectionHeader';
import LoadingSpinner from '../components/common/LoadingSpinner';
import VideoFilters from '../components/videos/VideoFilters';
import VideoCard from '../components/videos/VideoCard';
import VideoPlayer from '../components/videos/VideoPlayer';
import VideoUpload from '../components/videos/VideoUpload';
import useVideos from '../hooks/useVideos';

const SAMPLE_VIDEOS = [
  {
    id: '1',
    title: 'Sunday Morning Sermon: Walking in Faith',
    description: 'Pastor John shares a powerful message about trusting God in uncertain times.',
    type: 'youtube',
    youtubeId: 'dQw4w9WgXcQ',
    category: 'Sermon',
    speaker: 'Pastor John',
    date: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Worship Night Highlights',
    description: 'Beautiful moments from our Friday worship night gathering.',
    type: 'youtube',
    youtubeId: 'dQw4w9WgXcQ',
    category: 'Worship',
    speaker: 'Worship Team',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '3',
    title: 'Bible Study: Book of Romans',
    description: 'An in-depth study of Paul\'s letter to the Romans, chapter 8.',
    type: 'youtube',
    youtubeId: 'dQw4w9WgXcQ',
    category: 'Bible Study',
    speaker: 'Elder Sarah',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '4',
    title: 'Youth Conference 2025',
    description: 'Highlights from our annual youth conference.',
    type: 'youtube',
    youtubeId: 'dQw4w9WgXcQ',
    category: 'Youth',
    speaker: 'Youth Ministry',
    date: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

export default function VideosPage() {
  const [filters, setFilters] = useState({ category: '', search: '' });
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showUpload, setShowUpload] = useState(false);

  const { videos: firebaseVideos, loading, error } = useVideos(filters);
  const videos = firebaseVideos.length > 0 ? firebaseVideos : SAMPLE_VIDEOS;

  const filteredVideos = useMemo(() => {
    if (!filters.search) return videos;
    const term = filters.search.toLowerCase();
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(term) ||
        v.speaker?.toLowerCase().includes(term) ||
        v.description?.toLowerCase().includes(term)
    );
  }, [videos, filters.search]);

  return (
    <>
      <Container className="py-5">
        <SectionHeader
          title="Video Library"
          subtitle="Watch sermons, worship, and more"
        />

        {error && (
          <Alert variant="info" className="text-center">
            Showing sample videos. Connect Firebase to see live data.
          </Alert>
        )}

        <div className="text-end mb-3">
          <button
            className="btn btn-church"
            onClick={() => setShowUpload(!showUpload)}
          >
            {showUpload ? 'Hide Upload' : '+ Add Video'}
          </button>
        </div>

        {showUpload && <VideoUpload onComplete={() => setShowUpload(false)} />}

        <VideoFilters onFilterChange={setFilters} />

        {loading ? (
          <LoadingSpinner />
        ) : filteredVideos.length === 0 ? (
          <p className="text-center text-muted py-5">
            No videos found. Try adjusting your filters.
          </p>
        ) : (
          <Row className="g-4">
            {filteredVideos.map((video) => (
              <Col sm={6} lg={4} xl={3} key={video.id}>
                <VideoCard video={video} onSelect={setSelectedVideo} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <VideoPlayer
        video={selectedVideo}
        show={!!selectedVideo}
        onHide={() => setSelectedVideo(null)}
      />
    </>
  );
}
