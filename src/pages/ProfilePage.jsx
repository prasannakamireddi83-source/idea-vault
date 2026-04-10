import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [showShareTooltip, setShowShareTooltip] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleEditProfile = () => {
    navigate('/settings');
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  const handleShareProfile = async () => {
    const profileUrl = `${window.location.origin}/profile`;
    const shareText = `Check out Prasanna's profile on IdeaVault! 🚀 Developer | AI Enthusiast | Creator`;

    // Check if Web Share API is available (mobile devices)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Prasanna - IdeaVault Profile',
          text: shareText,
          url: profileUrl,
        });
        console.log('Shared successfully');
      } catch (error) {
        console.log('Error sharing:', error);
        // Fallback to copy to clipboard
        copyToClipboard(profileUrl);
      }
    } else {
      // Fallback for desktop browsers
      copyToClipboard(profileUrl);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setShowShareTooltip(true);
      
      // Hide tooltip after 2 seconds
      setTimeout(() => {
        setShowShareTooltip(false);
        setTimeout(() => setCopySuccess(false), 300);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('Failed to copy link. Please manually copy the URL.');
    }
  };

  const handleShareWithMessage = () => {
    const profileUrl = `${window.location.origin}/profile`;
    const message = encodeURIComponent(`Check out Prasanna's profile on IdeaVault! 🚀\n\n${profileUrl}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="profile-page">
      {/* Back to Home Button - Floating */}
      <button className="back-home-btn" onClick={handleBackToHome} title="Back to Home">
        <span className="back-icon">←</span>
        <span className="back-text">Home</span>
      </button>

      {/* Glow Orbs */}
      <div className="glow-orb" style={{ width: '650px', height: '650px', top: '-10%', left: '-15%', animationDuration: '70s' }}></div>
      <div className="glow-orb" style={{ width: '520px', height: '520px', bottom: '-20%', right: '-10%', animationDuration: '85s', animationDelay: '-30s' }}></div>

      {/* Share Success Toast */}
      {showShareTooltip && (
        <div className="share-toast">
          <div className="share-toast-content">
            <span className="share-toast-icon">{copySuccess ? '✅' : '🔗'}</span>
            <span>{copySuccess ? 'Profile link copied to clipboard!' : 'Sharing...'}</span>
          </div>
        </div>
      )}

      <div className="profile-container">

        {/* Hero */}
        <div className="profile-hero">
          <div className="avatar-hero">P</div>
        </div>

        {/* Profile Info */}
        <div className="profile-info">
          <h1>prasanna</h1>
          <div className="username">@prasanna • Andhra Pradesh, India</div>
          <p className="bio">
            Full-Stack Developer &amp; AI Enthusiast building modern web experiences.<br />
            Passionate about clean UI, animations, and turning ideas into reality.
          </p>

          <div style={{ marginTop: '1.8rem' }}>
            <button className="edit-btn" onClick={handleEditProfile}>
              ✏️ Edit Profile
            </button>
            <button className="share-btn" onClick={handleShareProfile}>
              📤 Share Profile
            </button>
          </div>

          {/* Social Share Options */}
          <div className="share-options">
            <button 
              className="social-share-btn whatsapp" 
              onClick={handleShareWithMessage}
              title="Share on WhatsApp"
            >
              💬 WhatsApp
            </button>
            <button 
              className="social-share-btn twitter" 
              onClick={() => {
                const profileUrl = `${window.location.origin}/profile`;
                window.open(`https://twitter.com/intent/tweet?text=Check out Prasanna's profile on IdeaVault! 🚀&url=${encodeURIComponent(profileUrl)}`, '_blank');
              }}
              title="Share on Twitter"
            >
              🐦 Twitter
            </button>
            <button 
              className="social-share-btn linkedin" 
              onClick={() => {
                const profileUrl = `${window.location.origin}/profile`;
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`, '_blank');
              }}
              title="Share on LinkedIn"
            >
              🔗 LinkedIn
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">47</div>
            <p>Projects</p>
          </div>
          <div className="stat-card">
            <div className="stat-number">128</div>
            <p>Contributions</p>
          </div>
          <div className="stat-card">
            <div className="stat-number">12.4k</div>
            <p>Followers</p>
          </div>
          <div className="stat-card">
            <div className="stat-number">89</div>
            <p>Coffees Drunk</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-item">
            <span style={{ fontSize: '1.8rem' }}>🚀</span>
            <div>
              <strong>Launched new AI-powered Settings UI</strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.85 }}>2 days ago</p>
            </div>
          </div>
          <div className="activity-item">
            <span style={{ fontSize: '1.8rem' }}>🎨</span>
            <div>
              <strong>Redesigned Profile with animated background</strong>
              <p style={{ margin: '4px 0 0 0', opacity: 0.85 }}>1 week ago</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="settings-card" style={{ background: 'var(--bg-card)', padding: '2rem' }}>
          <h2>Skills &amp; Interests</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '1rem' }}>
            {['React', 'TypeScript', 'Tailwind', 'Node.js', 'AI/ML', 'UI Design', 'Photography', 'Figma'].map((item, index) => (
              <span
                key={index}
                style={{
                  background: 'rgba(99, 102, 241, 0.15)',
                  padding: '10px 20px',
                  borderRadius: '30px',
                  fontSize: '0.95rem',
                  border: '1px solid rgba(165, 243, 252, 0.2)'
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;