import { Container, Row, Col, Alert } from 'react-bootstrap';
import SectionHeader from '../components/common/SectionHeader';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Calendar from '../components/plans/Calendar';
import EventCard from '../components/plans/EventCard';
import MinistryCard from '../components/plans/MinistryCard';
import useEvents from '../hooks/useEvents';

const SAMPLE_EVENTS = [
  {
    id: '1',
    title: 'Sunday Worship Service',
    description: 'Join us for a powerful time of worship and the Word.',
    date: new Date(Date.now() + 86400000).toISOString(),
    location: 'Main Sanctuary',
    category: 'Worship',
  },
  {
    id: '2',
    title: 'Community Outreach Day',
    description: 'Serving our neighbors with food distribution and prayer.',
    date: new Date(Date.now() + 86400000 * 3).toISOString(),
    location: 'Fellowship Hall',
    category: 'Outreach',
  },
  {
    id: '3',
    title: 'Women\'s Conference',
    description: 'An empowering conference for women of all ages.',
    date: new Date(Date.now() + 86400000 * 7).toISOString(),
    location: 'Conference Center',
    category: 'Conference',
  },
  {
    id: '4',
    title: 'Youth Night',
    description: 'Games, worship, and fellowship for teens and young adults.',
    date: new Date(Date.now() + 86400000 * 5).toISOString(),
    location: 'Youth Center',
    category: 'Youth',
  },
  {
    id: '5',
    title: 'Wednesday Bible Study',
    description: 'Diving deep into the Scriptures together.',
    date: new Date(Date.now() + 86400000 * 2).toISOString(),
    location: 'Room 201',
    category: 'Bible Study',
  },
  {
    id: '6',
    title: 'Marriage Retreat',
    description: 'A weekend retreat focused on strengthening marriages.',
    date: new Date(Date.now() + 86400000 * 14).toISOString(),
    location: 'Mountain Lodge',
    category: 'Special Event',
  },
];

const SAMPLE_MINISTRIES = [
  {
    id: '1',
    name: 'Worship Ministry',
    description: 'Leading the congregation in praise and worship through music.',
    leader: 'Sarah Johnson',
    meetingTime: 'Thursdays at 7:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400',
  },
  {
    id: '2',
    name: 'Youth Ministry',
    description: 'Empowering young people to live out their faith boldly.',
    leader: 'David Kim',
    meetingTime: 'Fridays at 6:30 PM',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
  },
  {
    id: '3',
    name: 'Outreach Ministry',
    description: 'Serving our community through acts of love and compassion.',
    leader: 'Grace Williams',
    meetingTime: 'Saturdays at 9:00 AM',
    imageUrl: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400',
  },
  {
    id: '4',
    name: 'Children\'s Ministry',
    description: 'Teaching children about God\'s love in fun and engaging ways.',
    leader: 'Mary Chen',
    meetingTime: 'Sundays at 9:00 AM',
    imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400',
  },
];

export default function PlansPage() {
  const { events: firebaseEvents, ministries: firebaseMinistries, loading, error } = useEvents();

  const events = firebaseEvents.length > 0 ? firebaseEvents : SAMPLE_EVENTS;
  const ministries = firebaseMinistries.length > 0 ? firebaseMinistries : SAMPLE_MINISTRIES;

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-5">
      {error && (
        <Alert variant="info" className="text-center">
          Showing sample data. Connect Firebase to see live data.
        </Alert>
      )}

      <SectionHeader
        title="Plans & Events"
        subtitle="Stay connected with what's happening at Delina Church"
      />

      <Row className="g-4 mb-5">
        <Col lg={4}>
          <Calendar events={events} />
        </Col>
        <Col lg={8}>
          <h4 className="mb-3">Upcoming Events</h4>
          <Row className="g-3">
            {events.map((event) => (
              <Col md={6} key={event.id}>
                <EventCard event={event} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      <SectionHeader
        title="Our Ministries"
        subtitle="Find your place to serve and grow"
      />

      <Row className="g-4">
        {ministries.map((ministry) => (
          <Col sm={6} lg={3} key={ministry.id}>
            <MinistryCard ministry={ministry} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
