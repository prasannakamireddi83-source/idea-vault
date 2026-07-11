import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [showShareTooltip, setShowShareTooltip] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [user, setUser] = useState(null);

  // User stats - all starting from 0
  const [stats, setStats] = useState({
    projects: 0,
    contributions: 0,
    followers: 0,
    coffees: 0
  });

  // Recent activity
  const [recentActivity, setRecentActivity] = useState([]);

  // Load user data from localStorage or context
  useEffect(() => {
    // Get user data from localStorage (or you can use React Context/Auth)
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (e) {
        console.error('Error loading user data:', e);
        setDefaultUser();
      }
    } else {
      setDefaultUser();
    }

    const savedTheme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Load stats from localStorage
    const savedStats = localStorage.getItem('profileStats');
    if (savedStats) {
      try {
        const parsedStats = JSON.parse(savedStats);
        setStats(parsedStats);
      } catch (e) {
        console.error('Error loading stats:', e);
      }
    }

    // Load activity from localStorage
    const savedActivity = localStorage.getItem('profileActivity');
    if (savedActivity) {
      try {
        const parsedActivity = JSON.parse(savedActivity);
        setRecentActivity(parsedActivity);
      } catch (e) {
        console.error('Error loading activity:', e);
      }
    }

    // Listen for profile updates
    const handleProfileUpdate = (event) => {
      if (event.detail) {
        const { type, value } = event.detail;
        updateStats(type, value);
      }
    };

    // Listen for new ideas from other pages
    const handleNewIdea = () => {
      updateStats('projects', 1);
      addActivity('💡', 'Posted a new idea!', 'Just now');
    };

    // Listen for likes received
    const handleLikeReceived = () => {
      updateStats('contributions', 1);
      addActivity('❤️', 'Received a like on your idea!', 'Just now');
    };

    // Listen for comments received
    const handleCommentReceived = () => {
      updateStats('contributions', 1);
      addActivity('💬', 'Received a comment on your idea!', 'Just now');
    };

    // Listen for new followers
    const handleNewFollower = () => {
      updateStats('followers', 1);
      addActivity('👤', 'New follower!', 'Just now');
    };

    // Listen for coffee purchases (optional)
    const handleCoffeePurchased = () => {
      updateStats('coffees', 1);
      addActivity('☕', 'Bought a coffee!', 'Just now');
    };

    window.addEventListener('profileUpdate', handleProfileUpdate);
    window.addEventListener('newIdeaPosted', handleNewIdea);
    window.addEventListener('likeReceived', handleLikeReceived);
    window.addEventListener('commentReceived', handleCommentReceived);
    window.addEventListener('newFollower', handleNewFollower);
    window.addEventListener('coffeePurchased', handleCoffeePurchased);

    return () => {
      window.removeEventListener('profileUpdate', handleProfileUpdate);
      window.removeEventListener('newIdeaPosted', handleNewIdea);
      window.removeEventListener('likeReceived', handleLikeReceived);
      window.removeEventListener('commentReceived', handleCommentReceived);
      window.removeEventListener('newFollower', handleNewFollower);
      window.removeEventListener('coffeePurchased', handleCoffeePurchased);
    };
  }, []);

  const setDefaultUser = () => {
    setUser({
      name: 'Guest User',
      username: 'guest',
      location: 'Your Location',
      bio: 'Welcome to IdeaVault! Customize your profile by logging in.',
      avatar: '👤'
    });
  };

  // Update stats function
  const updateStats = (type, value = 1) => {
    setStats(prev => {
      const newStats = {
        ...prev,
        [type]: prev[type] + value
      };
      // Save to localStorage
      localStorage.setItem('profileStats', JSON.stringify(newStats));
      return newStats;
    });
  };

  // Add activity function
  const addActivity = (icon, title, time) => {
    const newActivity = {
      id: Date.now(),
      icon,
      title,
      time
    };
    setRecentActivity(prev => {
      const updated = [newActivity, ...prev].slice(0, 10); // Keep only last 10 activities
      localStorage.setItem('profileActivity', JSON.stringify(updated));
      return updated;
    });
  };

  // Manual stats update function (for testing/development)
  const handleManualUpdate = (type) => {
    const updates = {
      project: 'projects',
      contribution: 'contributions',
      follower: 'followers',
      coffee: 'coffees'
    };
    const statType = updates[type];
    if (statType) {
      updateStats(statType);
      const messages = {
        project: '🚀 New project added!',
        contribution: '📈 Contribution recorded!',
        follower: '👤 New follower gained!',
        coffee: '☕ Coffee count increased!'
      };
      addActivity('📊', messages[type], 'Just now');
    }
  };

  const handleEditProfile = () => {
    navigate('/settings');
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  const handleShareProfile = async () => {
    const profileUrl = `${window.location.origin}/profile/${user?.username || 'user'}`;
    const shareText = `Check out ${user?.name || 'Prasanna'}'s profile on IdeaVault! 🚀 Developer | AI Enthusiast | Creator`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${user?.name || 'Prasanna'} - IdeaVault Profile`,
          text: shareText,
          url: profileUrl,
        });
        console.log('Shared successfully');
      } catch (error) {
        console.log('Error sharing:', error);
        copyToClipboard(profileUrl);
      }
    } else {
      copyToClipboard(profileUrl);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setShowShareTooltip(true);
      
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
    const profileUrl = `${window.location.origin}/profile/${user?.username || 'user'}`;
    const message = encodeURIComponent(`Check out ${user?.name || 'Prasanna'}'s profile on IdeaVault! 🚀\n\n${profileUrl}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  // Format number with commas
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user) return 'U';
    const name = user.name || 'User';
    const names = name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Get default activity if none exists
  const getDefaultActivity = () => {
    if (recentActivity.length === 0) {
      return [
        { id: 1, icon: '👋', title: `Welcome to IdeaVault, ${user?.name || 'User'}! Start sharing your ideas.`, time: 'Just now' },
        { id: 2, icon: '💡', title: 'Post your first idea to get started.', time: 'Just now' }
      ];
    }
    return recentActivity;
  };

  const displayActivity = getDefaultActivity();

  if (!user) {
    return <div className="loading-profile">Loading profile...</div>;
  }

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
          <div className="avatar-hero">
            {user.avatar && user.avatar.length <= 2 ? user.avatar : getUserInitials()}
          </div>
        </div>

        {/* Profile Info */}
        <div className="profile-info">
          <h1>{user.name || 'User'}</h1>
          <div className="username">@{user.username || 'user'} • {user.location || 'Your Location'}</div>
          <p className="bio">
            {user.bio || 'Full-Stack Developer &amp; AI Enthusiast building modern web experiences.<br />Passionate about clean UI, animations, and turning ideas into reality.'}
          </p>

          <div style={{ marginTop: '1.8rem' }}>
            <button className="edit-btn" onClick={handleEditProfile}>
              ✏️ Edit Profile
            </button>
            <button className="share-btn" onClick={handleShareProfile}>
              📤 Share Profile
            </button>
          </div>

          {/* Quick Stats Update Buttons - for testing */}
          <div style={{ marginTop: '1rem', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              className="quick-update-btn"
              onClick={() => handleManualUpdate('project')}
              style={{
                padding: '4px 12px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '20px',
                color: 'var(--text-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              🚀 +Project
            </button>
            <button 
              className="quick-update-btn"
              onClick={() => handleManualUpdate('contribution')}
              style={{
                padding: '4px 12px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '20px',
                color: 'var(--text-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              📈 +Contribution
            </button>
            <button 
              className="quick-update-btn"
              onClick={() => handleManualUpdate('follower')}
              style={{
                padding: '4px 12px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '20px',
                color: 'var(--text-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              👤 +Follower
            </button>
            <button 
              className="quick-update-btn"
              onClick={() => handleManualUpdate('coffee')}
              style={{
                padding: '4px 12px',
                background: 'rgba(99, 102, 241, 0.15)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '20px',
                color: 'var(--text-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              ☕ +Coffee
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
                const profileUrl = `${window.location.origin}/profile/${user.username || 'user'}`;
                window.open(`https://twitter.com/intent/tweet?text=Check out ${user.name || 'Prasanna'}'s profile on IdeaVault! 🚀&url=${encodeURIComponent(profileUrl)}`, '_blank');
              }}
              title="Share on Twitter"
            >
              🐦 Twitter
            </button>
            <button 
              className="social-share-btn linkedin" 
              onClick={() => {
                const profileUrl = `${window.location.origin}/profile/${user.username || 'user'}`;
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`, '_blank');
              }}
              title="Share on LinkedIn"
            >
              🔗 LinkedIn
            </button>
          </div>
        </div>

        {/* Stats - All starting from 0 */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{formatNumber(stats.projects)}</div>
            <p>Projects</p>
            {stats.projects === 0 && <span style={{ fontSize: '11px', opacity: 0.5 }}>Start posting ideas!</span>}
          </div>
          <div className="stat-card">
            <div className="stat-number">{formatNumber(stats.contributions)}</div>
            <p>Contributions</p>
            {stats.contributions === 0 && <span style={{ fontSize: '11px', opacity: 0.5 }}>Engage with others!</span>}
          </div>
          <div className="stat-card">
            <div className="stat-number">{formatNumber(stats.followers)}</div>
            <p>Followers</p>
            {stats.followers === 0 && <span style={{ fontSize: '11px', opacity: 0.5 }}>Build your network!</span>}
          </div>
          <div className="stat-card">
            <div className="stat-number">{formatNumber(stats.coffees)}</div>
            <p>Coffees Drunk</p>
            {stats.coffees === 0 && <span style={{ fontSize: '11px', opacity: 0.5 }}>Keep coding! ☕</span>}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          {displayActivity.map((activity) => (
            <div key={activity.id} className="activity-item">
              <span style={{ fontSize: '1.8rem' }}>{activity.icon}</span>
              <div>
                <strong>{activity.title}</strong>
                <p style={{ margin: '4px 0 0 0', opacity: 0.85 }}>{activity.time}</p>
              </div>
            </div>
          ))}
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