import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

let cachedApp: App | undefined;

class FirebaseAdminConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FirebaseAdminConfigError';
  }
}

function hasServiceAccountCredentials() {
  return Boolean(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);
}

function hasAdcProjectHint() {
  return Boolean(process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID);
}

function getFirebaseAdminApp(): App {
  if (cachedApp) {
    return cachedApp;
  }

  if (getApps().length > 0) {
    cachedApp = getApps()[0];
    return cachedApp;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    cachedApp = initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      projectId,
    });

    return cachedApp;
  }

  if (hasServiceAccountCredentials()) {
    throw new FirebaseAdminConfigError('Firebase Admin credentials are partially configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY together.');
  }

  if (hasAdcProjectHint()) {
    const adcProjectId = process.env.GOOGLE_CLOUD_PROJECT ?? process.env.GCLOUD_PROJECT ?? process.env.FIREBASE_PROJECT_ID;

    try {
      // For managed environments or local ADC auth, explicit projectId avoids project detection failures.
      cachedApp = initializeApp({ projectId: adcProjectId });
      return cachedApp;
    } catch (error) {
      throw new FirebaseAdminConfigError(`Firebase Admin could not initialize with Application Default Credentials. ${String(error)}`);
    }
  }

  throw new FirebaseAdminConfigError('Firebase Admin is not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in your environment.');
}

export function getFirestoreAdmin() {
  return getFirestore(getFirebaseAdminApp());
}
