// Firebase Console > Project settings > Your apps > Web app config.
// These web-app identifiers are public. Never put a service-account key here.
// Deploy Firestore rules and provision verified-email invitations before enabling login.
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
export const cloudDeployment = {
  appName:'hansTrip New Zealand',
  databaseId:'(default)',
  firestoreRegion:'asia-northeast3',
  plan:'Spark',
  googleSignInEnabled:false,
  firestoreRulesDeployed:false,
  storageEnabled:false,
  scheduledPushEnabled:false
};

// Enable only after the separate notification backend is deployed and verified.
// Then run: node firebase/prepare-push-config.mjs
export const notificationConfig = {
  vapidKey:null,
  functionsRegion:'asia-northeast3'
};
