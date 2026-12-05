// Public web-app identifiers from Firebase Console, not an Admin credential.
// Access to travel records is enforced by Auth + Firestore membership rules.
export const firebaseConfig = {
  apiKey:'AIzaSyDbMKye0N3bjwKHvm_wtLgNE5o8pxx41h8',
  authDomain:'naju17-a5698.firebaseapp.com',
  projectId:'naju17-a5698',
  storageBucket:'naju17-a5698.firebasestorage.app',
  messagingSenderId:'267397678820',
  appId:'1:267397678820:web:8f8407f485590f19330ef1'
};
export const tripId = 'nz-south-island-2026';
export const firebaseSdkVersion = '13.4.0';
export const cloudDeployment = {
  appName:'hansTrip New Zealand',
  databaseId:'(default)',
  firestoreRegion:'asia-northeast3',
  plan:'Spark',
  googleSignInEnabled:false,
  firestoreRulesDeployed:true,
  storageEnabled:false,
  scheduledPushEnabled:false
};

// Firebase Console > Cloud Messaging > Web Push certificates (PUBLIC VAPID key).
export const notificationConfig = {vapidKey:null,functionsRegion:'asia-northeast3'};
