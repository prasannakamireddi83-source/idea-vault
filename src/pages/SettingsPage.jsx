// src/pages/SettingsPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/NavBar';
import './Settings.css';

const SettingsPage = () => {
  const navigate = useNavigate();
  const { user: authUser, updateUser } = useAuth();
  
  const [theme, setTheme] = useState('dark');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Profile edit form state
  const [profileForm, setProfileForm] = useState({
    name: '',
    username: '',
    email: '',
    location: '',
    bio: '',
    skills: []
  });

  const [skillInput, setSkillInput] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Load user data from auth context
  useEffect(() => {
    if (authUser) {
      setProfileForm({
        name: authUser.name || '',
        username: authUser.username || `@${authUser.name?.toLowerCase().replace(/\s/g, '_') || 'user'}`,
        email: authUser.email || '',
        location: authUser.location || '',
        bio: authUser.bio || '',
        skills: authUser.skills || []
      });
    }
  }, [authUser]);

  // Theme handling
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

    document.documentElement.setAttribute('data-theme', savedTheme);
    setTheme(savedTheme);
  }, []);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setTheme(newTheme);
    showNotification(`${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated!`, 'info');
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Get user initials
  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Get user color
  const getUserColor = (name) => {
    const colors = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#10b981", "#f59e0b", "#06b6d4", "#3b82f6"];
    if (!name) return colors[0];
    const index = name.length % colors.length;
    return colors[index];
  };

  // Handle profile form change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  // Add skill
  const addSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim() !== '') {
      e.preventDefault();
      if (profileForm.skills.length < 10) {
        const trimmedSkill = skillInput.trim();
        if (!profileForm.skills.includes(trimmedSkill)) {
          setProfileForm(prev => ({
            ...prev,
            skills: [...prev.skills, trimmedSkill]
          }));
          setSkillInput('');
        } else {
          showNotification('Skill already exists!', 'error');
        }
      } else {
        showNotification('Maximum 10 skills allowed!', 'error');
      }
    }
  };

  // Remove skill
  const removeSkill = (index) => {
    setProfileForm(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  // Handle password change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate password
  const validatePassword = () => {
    let errors = {};
    if (!passwordForm.currentPassword) errors.currentPassword = 'Current password is required';
    if (!passwordForm.newPassword) errors.newPassword = 'New password is required';
    if (passwordForm.newPassword.length < 8) errors.newPassword = 'Password must be at least 8 characters';
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Save profile changes
  const handleSaveProfile = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Update user in auth context
      if (updateUser) {
        updateUser({
          ...authUser,
          name: profileForm.name,
          email: profileForm.email,
          location: profileForm.location,
          bio: profileForm.bio,
          skills: profileForm.skills,
          username: profileForm.username
        });
      }
      
      // Also update localStorage for persistence
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          userData.name = profileForm.name;
          userData.email = profileForm.email;
          userData.location = profileForm.location;
          userData.bio = profileForm.bio;
          userData.skills = profileForm.skills;
          userData.username = profileForm.username;
          localStorage.setItem('user', JSON.stringify(userData));
        } catch (e) {
          console.error('Error updating user data:', e);
        }
      }
      
      setIsLoading(false);
      setShowEditModal(false);
      showNotification('✅ Profile updated successfully!', 'success');
    }, 1000);
  };

  // Handle password change submit
  const handleSubmitPassword = () => {
    if (!validatePassword()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowPasswordModal(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showNotification('🔒 Password changed successfully!', 'success');
    }, 1000);
  };

  // Handle delete account
  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone!')) {
      showNotification('Account deletion request submitted', 'info');
    }
  };

  // Get user data for display
  const userDisplayName = authUser?.name || 'Prasanna';
  const userEmail = authUser?.email || 'prasanna@gmail.com';
  const userLocation = authUser?.location || 'Andhra Pradesh, India';
  const userInitials = getInitials(userDisplayName);
  const userColor = getUserColor(userDisplayName);

  return (
    <div className="settings-page">
      {/* Navbar */}
      <Navbar />

      {/* Toast Notification */}
      {showToast && (
        <div className={`settings-toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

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

        {/* Profile Section - Now uses auth user data */}
        <div className="settings-card">
          <h2>Profile Information</h2>
          <div className="profile-section">
            <div 
              className="avatar-large" 
              style={{ background: `linear-gradient(135deg, ${userColor}, ${userColor}dd)` }}
            >
              {userInitials}
            </div>
            <div className="profile-info">
              <h3>{userDisplayName}</h3>
              <p>{userEmail}</p>
              <p>{userLocation}</p>
            </div>
            <button className="edit-profile-btn" onClick={() => setShowEditModal(true)}>
              <span className="icon">✏️</span>
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Account Settings */}
        <div className="settings-card">
          <h2>Account Settings</h2>
          <div className="setting-item">
            <label>Username</label>
            <span>{authUser?.username || `@${userDisplayName.toLowerCase().replace(/\s/g, '_')}`}</span>
          </div>
          <div className="setting-item">
            <label>Email Address</label>
            <span>{userEmail}</span>
          </div>
          <div className="setting-item">
            <label>Change Password</label>
            <button 
              onClick={() => setShowPasswordModal(true)}
              className="update-btn"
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
            <button className="enable-btn">Enable</button>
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
        <div className="settings-card danger-zone">
          <h2 style={{ color: '#f87171' }}>Danger Zone</h2>
          <div className="setting-item">
            <div>
              <strong>Delete Account</strong>
              <p className="danger-text">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
            </div>
            <button className="delete-account-btn" onClick={handleDeleteAccount}>
              Delete Account
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowEditModal(false)}>✕</button>
            <h2>✏️ Edit Profile</h2>
            
            <div className="modal-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={profileForm.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={profileForm.username}
                  onChange={handleProfileChange}
                  placeholder="Enter username"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={profileForm.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={profileForm.location}
                  onChange={handleProfileChange}
                  placeholder="Enter your location"
                />
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={profileForm.bio}
                  onChange={handleProfileChange}
                  placeholder="Tell us about yourself"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Skills (Press Enter to add)</label>
                <div className="skills-input-wrapper">
                  {profileForm.skills.map((skill, index) => (
                    <span key={index} className="skill-chip">
                      {skill}
                      <button onClick={() => removeSkill(index)}>×</button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={addSkill}
                    placeholder="Add a skill..."
                    className="skill-input"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button 
                  className="save-btn" 
                  onClick={handleSaveProfile}
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving...' : '💾 Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPasswordModal(false)}>✕</button>
            <h2>🔒 Change Password</h2>
            
            <div className="modal-form">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                  className={passwordErrors.currentPassword ? 'error' : ''}
                />
                {passwordErrors.currentPassword && (
                  <span className="error-text">{passwordErrors.currentPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password (min 8 characters)"
                  className={passwordErrors.newPassword ? 'error' : ''}
                />
                {passwordErrors.newPassword && (
                  <span className="error-text">{passwordErrors.newPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm new password"
                  className={passwordErrors.confirmPassword ? 'error' : ''}
                />
                {passwordErrors.confirmPassword && (
                  <span className="error-text">{passwordErrors.confirmPassword}</span>
                )}
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowPasswordModal(false)}>
                  Cancel
                </button>
                <button 
                  className="save-btn" 
                  onClick={handleSubmitPassword}
                  disabled={isLoading}
                >
                  {isLoading ? 'Updating...' : '🔑 Update Password'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;