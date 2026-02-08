import { useState, useEffect } from 'react';
import { fetchEvents, fetchUpcomingEvents, fetchMinistries } from '../firebase/eventService';

export default function useEvents() {
  const [events, setEvents] = useState([]);
  const [ministries, setMinistries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    Promise.all([fetchEvents(), fetchMinistries()])
      .then(([eventsData, ministriesData]) => {
        if (!cancelled) {
          setEvents(eventsData);
          setMinistries(ministriesData);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { events, ministries, loading, error };
}

export function useUpcomingEvents(count = 3) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchUpcomingEvents(count)
      .then((data) => {
        if (!cancelled) setEvents(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [count]);

  return { events, loading, error };
}
