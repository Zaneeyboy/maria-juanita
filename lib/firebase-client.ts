import { getApp, getApps, initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? 'AIzaSyBJ7uEIp2YmGmc3Vk6KNYyrHAwFYZ7xGwc',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? 'maria-juanita.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'maria-juanita',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? 'maria-juanita.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '564765351288',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '1:564765351288:web:c5f2eb0213990878777c8d',
};

export function getFirebaseClientApp() {
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}
