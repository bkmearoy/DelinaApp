import {
  collection,
  getDocs,
  query,
  orderBy,
  where,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';

const eventsCollection = collection(db, 'events');
const ministriesCollection = collection(db, 'ministries');

export async function fetchEvents() {
  const q = query(eventsCollection, orderBy('date', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchUpcomingEvents(count = 3) {
  const now = Timestamp.fromDate(new Date());
  const q = query(
    eventsCollection,
    where('date', '>=', now),
    orderBy('date', 'asc'),
    limit(count)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchMinistries() {
  const q = query(ministriesCollection, orderBy('name', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}
