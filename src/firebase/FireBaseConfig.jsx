// firebase/FireBaseConfig.jsx
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACP29CR24v9WHXNRoJCbjFwCRh1-GxdaI",
  authDomain: "authexample-38360.firebaseapp.com",
  projectId: "authexample-38360",
  storageBucket: "authexample-38360.firebasestorage.app",
  messagingSenderId: "406798137584",
  appId: "1:406798137584:web:b8b6ec6fc25e4dfddc2a35",
  measurementId: "G-JQP31ZV0HS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Auth Providers
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

// Configure Google Provider
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Configure GitHub Provider
githubProvider.addScope('read:user');
githubProvider.setCustomParameters({
  allow_signup: 'true'
});

// Export all services
export { auth, googleProvider, githubProvider };
export default app;
