// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import PostIdeaPage from "./pages/PostIdeaPage";
import MyIdeasPage from "./pages/MyIdeasPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import Dashboard from "./pages/Dashboard";
import TrendingPage from "./pages/TrendingPage";
import Bookmarks from "./pages/BookMarks";
import SocialHub from "./pages/SocialHub";

// Loading Component
const LoadingSpinner = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #0f0f1a 0%, #0a0a0f 100%)',
    color: '#ffffff'
  }}>
    <div style={{ textAlign: 'center' }}>
      <div className="loading-spinner"></div>
      <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading...</p>
    </div>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  console.log('ProtectedRoute - user:', user, 'loading:', loading); // Debug log
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!user) {
    console.log('No user, redirecting to signin');
    return <Navigate to="/signin" replace />;
  }
  
  console.log('User authenticated, showing protected content');
  return children;
};

// App Content Component
const AppContent = () => {
  const { user, loading } = useAuth();

  console.log('AppContent - user:', user, 'loading:', loading); // Debug log

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/" 
        element={!user ? <SignUp /> : <Navigate to="/home" replace />} 
      />
      <Route 
        path="/signin" 
        element={!user ? <SignIn /> : <Navigate to="/home" replace />} 
      />

      {/* Protected Routes */}
      <Route 
        path="/home" 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/post" 
        element={
          <ProtectedRoute>
            <PostIdeaPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/myideas" 
        element={
          <ProtectedRoute>
            <MyIdeasPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/trending" 
        element={
          <ProtectedRoute>
            <TrendingPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/bookmark" 
        element={
          <ProtectedRoute>
            <Bookmarks />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/socialhub" 
        element={
          <ProtectedRoute>
            <SocialHub />
          </ProtectedRoute>
        } 
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;