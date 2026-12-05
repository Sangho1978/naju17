// Firebase Console > Project settings > Your apps > Web app config.
// These web-app identifiers are public. Never put a service-account key here.
// Deploy ../firebase/*.rules and register trip members BEFORE enabling this file.
export const firebaseConfig = {
  apiKey: 'YOUR_WEB_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT',
  storageBucket: 'YOUR_PROJECT.firebasestorage.app',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_WEB_APP_ID'
};
export const tripId = 'nz-south-island-2026';
export const firebaseSdkVersion = '13.4.0';

// After updating firebase-config.js, run: node firebase/prepare-push-config.mjs
export const notificationConfig = {
  vapidKey:'YOUR_PUBLIC_WEB_PUSH_VAPID_KEY',
  functionsRegion:'asia-northeast3'
};
