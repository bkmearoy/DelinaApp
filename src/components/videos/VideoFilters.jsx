import { useState, useEffect } from 'react';
import { Row, Col, Form } from 'react-bootstrap';
import { FiSearch } from 'react-icons/fi';

const CATEGORIES = ['All', 'Sermon', 'Worship', 'Bible Study', 'Youth', 'Special Event'];

export default function VideoFilters({ onFilterChange }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onFilterChange({
        category: category === 'All' ? '' : category,
        search,
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [category, search]);

  return (
    <Row className="mb-4 g-3 align-items-end">
      <Col md={4}>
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
      <Col md={8}>
        <Form.Group>
          <Form.Label className="fw-bold small">Search</Form.Label>
          <div className="position-relative">
            <FiSearch
              className="position-absolute top-50 translate-middle-y text-muted"
              style={{ left: '12px' }}
            />
            <Form.Control
              type="text"
              placeholder="Search videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
          </div>
        </Form.Group>
      </Col>
    </Row>
  );
}
