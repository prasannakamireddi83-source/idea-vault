import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';   // ← Add this import
import './Settings.css';

const SettingsPage = () => {
  const navigate = useNavigate();   // ← For back button
  const [theme, setTheme] = useState('dark');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  // Theme handling
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

    document.documentElement.setAttribute('data-theme', savedTheme);
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setTheme(newTheme);
  };

  // Back Button Handler
  const handleBack = () => {
    navigate(-1);                    // Go back to previous page
    // Alternative if not using React Router: window.history.back();
  };

  // Change Password Handler
  const handleChangePassword = () => {
    setShowPasswordModal(true);
  };

  const closePasswordModal = () => {
    setShowPasswordModal(false);
    // You can add actual password change logic here later
  };

  const handleEditProfile = () => {
    setShowEditModal(true);
  };

  return (
    <div className="settings-page">
      {/* Animated Glow Orbs */}
      <div className="glow-orb glow-orb1"></div>
      <div className="glow-orb glow-orb2"></div>
      <div className="glow-orb glow-orb3"></div>

      <div className="settings-container">
        {/* Header with Working Back Button */}
        <div className="settings-header">
          <button className="back-btn" onClick={handleBack}>
            ← Back
          </button>
          <h1>Settings</h1>
        </div>

        {/* Profile Section */}
        <div className="settings-card">
          <h2>Profile Information</h2>
          <div className="profile-section">
            <div className="avatar-large">S</div>
            <div className="profile-info">
              <h3>Prasanna</h3>
              <p>prasanna@gmail.com</p>
              <p>Andhra Pradesh, India</p>
            </div>
            <button className="edit-profile-btn" onClick={handleEditProfile}>
              <span className="icon">✏️</span>
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Account Settings - Change Password now works */}
        <div className="settings-card">
          <h2>Account Settings</h2>
          <div className="setting-item">
            <label>Username</label>
            <span>@prassu</span>
          </div>
          <div className="setting-item">
            <label>Email Address</label>
            <span>prasanna@gmail.com</span>
          </div>
          <div className="setting-item">
            <label>Change Password</label>
            <button 
              onClick={handleChangePassword}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--accent)', 
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '500'
              }}
            >
              Update
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card">
          <h2>Notifications</h2>
          <div className="setting-item">
            <label>Email Notifications</label>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <label>Push Notifications</label>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <label>Marketing Emails</label>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="settings-card">
          <h2>Privacy & Security</h2>
          <div className="setting-item">
            <label>Two-Factor Authentication</label>
            <button style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}>
              Enable
            </button>
          </div>
          <div className="setting-item">
            <label>Make Profile Public</label>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-card">
          <h2>Appearance</h2>
          <div className="setting-item">
            <span>Theme</span>
            <label className="switch theme-toggle">
              <input
                type="checkbox"
                checked={theme === 'light'}
                onChange={toggleTheme}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="settings-card">
          <h2 style={{ color: '#f87171' }}>Danger Zone</h2>
          <div className="setting-item">
            <div>
              <strong>Delete Account</strong>
              <p className="danger-text">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
            </div>
            <button className="delete-account-btn">Delete Account</button>
          </div>
        </div>

        <button className="save-btn">Save Changes</button>
      </div>

      {/* Simple Modals */}
      {showEditModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '20px', width: '90%', maxWidth: '420px' }}>
            <h2>Edit Profile</h2>
            <p>Form fields will go here...</p>
            <button onClick={() => setShowEditModal(false)} style={{ marginTop: '1rem' }}>Close</button>
          </div>
        </div>
      )}

      {showPasswordModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '20px', width: '90%', maxWidth: '420px' }}>
            <h2>Change Password</h2>
            <p>Password change form will go here...</p>
            <button onClick={closePasswordModal} style={{ marginTop: '1rem' }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;