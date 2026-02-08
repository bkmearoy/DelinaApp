import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  query,
  orderBy,
  where,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from './config';

const videosCollection = collection(db, 'videos');

export async function fetchVideos(filters = {}) {
  const constraints = [orderBy('date', 'desc')];

  if (filters.category) {
    constraints.push(where('category', '==', filters.category));
  }

  const q = query(videosCollection, ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchVideoById(id) {
  const snap = await getDoc(doc(db, 'videos', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function addYoutubeVideo(data) {
  return addDoc(videosCollection, {
    ...data,
    type: 'youtube',
    createdAt: new Date(),
  });
}

export function uploadVideo(file, metadata, onProgress) {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, `videos/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => reject(error),
      async () => {
        const videoUrl = await getDownloadURL(uploadTask.snapshot.ref);
        const docRef = await addDoc(videosCollection, {
          ...metadata,
          type: 'uploaded',
          videoUrl,
          createdAt: new Date(),
        });
        resolve(docRef);
      }
    );
  });
}
