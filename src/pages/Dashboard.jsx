import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [user, setUser] = useState({
    id: 1,
    name: "Prasanna Kamireddi",
    username: "@prasanna_k",
    email: "prasanna@example.com",
    avatar: "PK",
    coverPhoto: null,
    bio: "Full-stack developer & AI enthusiast | Building innovative solutions for real-world problems 🚀",
    location: "San Francisco, CA",
    joinDate: "2023-08-15",
    skills: ["React", "Node.js", "Python", "AI/ML", "UI/UX"],
    stats: {
      ideas: 47,
      followers: 12458,
      following: 356,
      likes: 8920,
      shares: 2340
    },
    badges: ["Top Innovator", "AI Expert", "Community Leader", "Early Adopter"],
    verified: true
  });

  // Project Progress Data
  const [projects, setProjects] = useState([
    { id: 1, name: "AI Resume Builder", progress: 92, status: "Launching Soon", color: "#6366f1", tasks: 24, completed: 22, description: "AI-powered resume builder with ATS optimization and smart suggestions" },
    { id: 2, name: "Smart Expense Tracker", progress: 78, status: "Development", color: "#10b981", tasks: 18, completed: 14, description: "ML-based expense tracking with predictive analytics" },
    { id: 3, name: "Virtual Interior Designer", progress: 65, status: "Prototype", color: "#f59e0b", tasks: 12, completed: 8, description: "AR-based interior design visualization tool" },
    { id: 4, name: "Code Review Assistant", progress: 45, status: "Research", color: "#ec4899", tasks: 8, completed: 3, description: "AI-powered code review and optimization tool" }
  ]);

  // Learning Progress
  const [learningGoals, setLearningGoals] = useState([
    { id: 1, name: "Advanced React Patterns", progress: 85, hours: 40, completed: 34 },
    { id: 2, name: "Machine Learning Fundamentals", progress: 60, hours: 50, completed: 30 },
    { id: 3, name: "Cloud Architecture (AWS)", progress: 40, hours: 60, completed: 24 }
  ]);

  // Goals and Milestones
  const [goals, setGoals] = useState([
    { id: 1, title: "Reach 15K Followers", current: 12458, target: 15000, unit: "followers" },
    { id: 2, title: "Launch 50 Ideas", current: 47, target: 50, unit: "ideas" },
    { id: 3, title: "Get 10K Likes", current: 8920, target: 10000, unit: "likes" }
  ]);

  // Weekly Activity Data
  const [weeklyActivity, setWeeklyActivity] = useState([
    { day: "Mon", ideas: 3, likes: 45 },
    { day: "Tue", ideas: 5, likes: 67 },
    { day: "Wed", ideas: 2, likes: 34 },
    { day: "Thu", ideas: 7, likes: 89 },
    { day: "Fri", ideas: 4, likes: 56 },
    { day: "Sat", ideas: 6, likes: 78 },
    { day: "Sun", ideas: 3, likes: 43 }
  ]);

  const [activities, setActivities] = useState([
    {
      id: 1,
      type: "idea",
      title: "AI Resume Builder Pro",
      description: "Launched a new AI-powered resume builder with ATS optimization",
      date: "2024-01-15T10:30:00Z",
      likes: 234,
      comments: 45,
      status: "completed",
      icon: "💡"
    },
    {
      id: 2,
      type: "collaboration",
      title: "Smart Expense Tracker",
      description: "Started collaboration with FinTech startup",
      date: "2024-01-12T14:20:00Z",
      partners: 3,
      status: "in-progress",
      icon: "🤝"
    },
    {
      id: 3,
      type: "achievement",
      title: "Reached 10K Followers",
      description: "Milestone achievement - 10,000 followers",
      date: "2024-01-10T09:15:00Z",
      icon: "🎉"
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "like",
      message: "Sarah Chen liked your idea 'AI Resume Builder'",
      time: "2024-01-15T08:30:00Z",
      read: false,
      icon: "❤️"
    },
    {
      id: 2,
      type: "comment",
      message: "Marcus Johnson commented on your post",
      time: "2024-01-14T15:20:00Z",
      read: false,
      icon: "💬"
    },
    {
      id: 3,
      type: "follow",
      message: "Emily Watson started following you",
      time: "2024-01-13T10:15:00Z",
      read: true,
      icon: "👥"
    }
  ]);

  const [activeTab, setActiveTab] = useState("overview");
  const [showSettings, setShowSettings] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedBio, setEditedBio] = useState(user.bio);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectModal, setShowProjectModal] = useState(false);

  const fileInputRef = useRef(null);
  const modalRef = useRef(null);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  // Handle like idea
  const handleLike = useCallback((ideaId) => {
    showNotification("Liked! ❤️", "success");
  }, [showNotification]);

  // Handle follow suggestion
  const handleFollow = useCallback((userId) => {
    showNotification("Followed! 👥", "success");
  }, [showNotification]);

  // Handle mark notification as read
  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  }, []);

  // Handle mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    showNotification("All notifications marked as read", "info");
  }, [showNotification]);

  // Handle edit profile
  const handleEditProfile = useCallback(() => {
    if (isEditing) {
      setUser(prev => ({ ...prev, bio: editedBio }));
      showNotification("Profile updated successfully!", "success");
    }
    setIsEditing(!isEditing);
  }, [isEditing, editedBio, showNotification]);

  // Handle share achievement
  const handleShare = useCallback(() => {
    navigator.clipboard.writeText("Check out my achievements on Innovation Hub!");
    showNotification("Link copied to clipboard! 📋", "info");
  }, [showNotification]);

  // Handle cover photo upload
  const handleCoverUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser(prev => ({ ...prev, coverPhoto: reader.result }));
        showNotification("Cover photo updated!", "success");
      };
      reader.readAsDataURL(file);
    }
  }, [showNotification]);

  // Handle view project details
  const handleViewProject = useCallback((project) => {
    setSelectedProject(project);
    setShowProjectModal(true);
  }, []);

  // Close project modal
  const closeProjectModal = useCallback(() => {
    setShowProjectModal(false);
    setSelectedProject(null);
  }, []);

  // Get random color
  const getRandomColor = (str) => {
    const colors = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#10b981", "#f59e0b", "#06b6d4"];
    const index = str.length % colors.length;
    return colors[index];
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case "completed": return "#10b981";
      case "in-progress": return "#f59e0b";
      default: return "#6366f1";
    }
  };

  // Calculate overall progress
  const overallProgress = useMemo(() => {
    const totalProgress = projects.reduce((sum, p) => sum + p.progress, 0);
    return Math.round(totalProgress / projects.length);
  }, [projects]);

  return (
    <div className="user-dashboard">
      {/* Toast Notification */}
      {showToast && (
        <div className={`dashboard-toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

      {/* Project Details Modal */}
      {showProjectModal && selectedProject && (
        <div className="modal-overlay">
          <div className="project-modal" ref={modalRef}>
            <div className="modal-header">
              <h2>📋 {selectedProject.name}</h2>
              <button className="modal-close" onClick={closeProjectModal}>✕</button>
            </div>
            <div className="modal-body">
              <div className="project-detail-section">
                <h4>Description</h4>
                <p>{selectedProject.description}</p>
              </div>
              <div className="project-detail-section">
                <h4>Progress Overview</h4>
                <div className="detail-progress">
                  <div className="progress-label">
                    <span>Overall Progress</span>
                    <span>{selectedProject.progress}%</span>
                  </div>
                  <div className="detail-progress-bar">
                    <div className="detail-progress-fill" style={{ width: `${selectedProject.progress}%`, background: selectedProject.color }}></div>
                  </div>
                </div>
              </div>
              <div className="project-detail-section">
                <h4>Tasks Completion</h4>
                <div className="task-detail">
                  <span>✅ Completed: {selectedProject.completed}</span>
                  <span>📋 Total: {selectedProject.tasks}</span>
                  <span>📊 Rate: {Math.round((selectedProject.completed / selectedProject.tasks) * 100)}%</span>
                </div>
              </div>
              <div className="project-detail-section">
                <h4>Status</h4>
                <span className="detail-status" style={{ background: selectedProject.color }}>{selectedProject.status}</span>
              </div>
              <div className="project-detail-section">
                <h4>Milestones</h4>
                <ul className="milestone-list">
                  <li>✅ Project initiated</li>
                  <li>{selectedProject.progress >= 25 ? "✅" : "⏳"} Research completed</li>
                  <li>{selectedProject.progress >= 50 ? "✅" : "⏳"} Development started</li>
                  <li>{selectedProject.progress >= 75 ? "✅" : "⏳"} Beta testing</li>
                  <li>{selectedProject.progress >= 100 ? "✅" : "⏳"} Final launch</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button className="close-modal-btn" onClick={closeProjectModal}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Animated Background */}
      <div className="dashboard-bg">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>
        <div className="bg-orb orb-4"></div>
      </div>

      {/* Cover Photo */}
      <div className="cover-section">
        <div 
          className="cover-photo"
          style={{ 
            backgroundImage: user.coverPhoto ? `url(${user.coverPhoto})` : 
            "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
          }}
        >
          <button className="change-cover-btn" onClick={() => fileInputRef.current.click()}>
            📸 Change Cover
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleCoverUpload}
          />
        </div>
        
        {/* Profile Info */}
        <div className="profile-info-section">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar" style={{ background: `linear-gradient(135deg, ${getRandomColor(user.name)}, ${getRandomColor(user.name + "2")})` }}>
              {user.avatar}
            </div>
            {user.verified && <div className="verified-icon">✓</div>}
          </div>
          
          <div className="profile-details">
            <div className="profile-name-section">
              <h1>{user.name}</h1>
              <p className="profile-username">{user.username}</p>
              {user.verified && <span className="verified-badge-large">Verified Innovator</span>}
            </div>
            
            {isEditing ? (
              <textarea
                className="bio-edit"
                value={editedBio}
                onChange={(e) => setEditedBio(e.target.value)}
                rows="3"
              />
            ) : (
              <p className="profile-bio">{user.bio}</p>
            )}
            
            <div className="profile-meta">
              <span>📍 {user.location}</span>
              <span>📅 Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            </div>
            
            <div className="profile-actions">
              <button className="edit-profile-btn" onClick={handleEditProfile}>
                {isEditing ? "💾 Save Changes" : "✏️ Edit Profile"}
              </button>
              <button className="share-profile-btn" onClick={handleShare}>
                📤 Share Profile
              </button>
              <button className="settings-btn" onClick={() => setShowSettings(!showSettings)}>
                ⚙️ Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💡</div>
          <div className="stat-content">
            <h3>{user.stats.ideas.toLocaleString()}</h3>
            <p>Total Ideas</p>
            <span className="stat-trend up">↑ 12%</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{user.stats.followers.toLocaleString()}</h3>
            <p>Followers</p>
            <span className="stat-trend up">↑ 18%</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-content">
            <h3>{user.stats.following.toLocaleString()}</h3>
            <p>Following</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">❤️</div>
          <div className="stat-content">
            <h3>{user.stats.likes.toLocaleString()}</h3>
            <p>Total Likes</p>
            <span className="stat-trend up">↑ 24%</span>
          </div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="overall-progress-card">
        <div className="progress-header">
          <div>
            <h3>📊 Overall Progress</h3>
            <p>Your journey towards success</p>
          </div>
          <div className="progress-stats">
            <span className="progress-percentage">{overallProgress}%</span>
            <span className="progress-label">Complete</span>
          </div>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${overallProgress}%` }}
          >
            <div className="progress-glow"></div>
          </div>
        </div>
        <div className="progress-milestones">
          <div className="milestone">🎯 Goals: 3 Active</div>
          <div className="milestone">🏆 Projects: {projects.filter(p => p.progress === 100).length} Completed</div>
          <div className="milestone">📚 Learning: {learningGoals.filter(l => l.progress === 100).length} Courses</div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === "projects" ? "active" : ""}`}
          onClick={() => setActiveTab("projects")}
        >
          🚀 Projects
        </button>
        <button 
          className={`tab-btn ${activeTab === "learning" ? "active" : ""}`}
          onClick={() => setActiveTab("learning")}
        >
          📚 Learning
        </button>
        <button 
          className={`tab-btn ${activeTab === "goals" ? "active" : ""}`}
          onClick={() => setActiveTab("goals")}
        >
          🎯 Goals
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "overview" && (
          <div className="overview-grid">
            {/* Skills & Badges */}
            <div className="skills-card">
              <h3>⭐ Skills & Expertise</h3>
              <div className="skills-list">
                {user.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
              
              <h3>🏆 Badges & Achievements</h3>
              <div className="badges-list">
                {user.badges.map((badge, index) => (
                  <div key={index} className="badge-item">
                    <div className="badge-icon">
                      {index === 0 && "🏆"}
                      {index === 1 && "🤖"}
                      {index === 2 && "👑"}
                      {index === 3 && "⭐"}
                    </div>
                    <div className="badge-info">
                      <div className="badge-name">{badge}</div>
                      <div className="badge-date">Earned 2024</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Projects Progress */}
            <div className="projects-progress-card">
              <h3>🚀 Top Projects Progress</h3>
              {projects.slice(0, 3).map((project, index) => (
                <div key={project.id} className="project-progress-item">
                  <div className="project-header">
                    <span className="project-name">{project.name}</span>
                    <span className="project-status" style={{ color: project.color }}>{project.status}</span>
                  </div>
                  <div className="project-progress-bar">
                    <div 
                      className="project-progress-fill" 
                      style={{ width: `${project.progress}%`, background: project.color }}
                    >
                      <span className="progress-text">{project.progress}%</span>
                    </div>
                  </div>
                  <div className="project-tasks">
                    <span>✅ {project.completed}/{project.tasks} tasks completed</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Weekly Activity Chart */}
            <div className="weekly-activity-card">
              <h3>📊 Weekly Activity</h3>
              <div className="weekly-chart">
                {weeklyActivity.map((day, index) => (
                  <div key={day.day} className="day-bar-container">
                    <div className="day-bars">
                      <div 
                        className="ideas-bar" 
                        style={{ height: `${day.ideas * 10}px` }}
                        title={`${day.ideas} ideas`}
                      ></div>
                      <div 
                        className="likes-bar" 
                        style={{ height: `${day.likes * 0.5}px` }}
                        title={`${day.likes} likes`}
                      ></div>
                    </div>
                    <span className="day-label">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <span><div className="legend-color ideas-legend"></div> Ideas</span>
                <span><div className="legend-color likes-legend"></div> Likes</span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="activity-card">
              <h3>🔄 Recent Activity</h3>
              <div className="activity-list">
                {activities.slice(0, 3).map((activity, index) => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-icon" style={{ background: getStatusColor(activity.status) }}>
                      {activity.icon}
                    </div>
                    <div className="activity-details">
                      <div className="activity-title">{activity.title}</div>
                      <div className="activity-description">{activity.description}</div>
                      <div className="activity-time">{formatDate(activity.date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="quick-stats-card">
              <h3>📈 Quick Stats</h3>
              <div className="quick-stats-grid">
                <div className="quick-stat">
                  <div className="quick-stat-value">{user.stats.shares.toLocaleString()}</div>
                  <div className="quick-stat-label">Total Shares</div>
                </div>
                <div className="quick-stat">
                  <div className="quick-stat-value">{notifications.filter(n => !n.read).length}</div>
                  <div className="quick-stat-label">Unread</div>
                </div>
                <div className="quick-stat">
                  <div className="quick-stat-value">{projects.length}</div>
                  <div className="quick-stat-label">Active Projects</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="projects-tab">
            <div className="projects-header">
              <h2>🚀 Active Projects</h2>
              <p>Track your project progress and milestones</p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={project.id} className="project-full-card">
                  <div className="project-header-section">
                    <div className="project-icon" style={{ background: project.color }}>📁</div>
                    <div className="project-info-header">
                      <h3>{project.name}</h3>
                      <span className="project-status-badge" style={{ background: project.color }}>{project.status}</span>
                    </div>
                  </div>
                  <div className="project-progress-section">
                    <div className="progress-label">
                      <span>Overall Progress</span>
                      <span className="progress-value">{project.progress}%</span>
                    </div>
                    <div className="project-main-progress">
                      <div 
                        className="project-main-fill" 
                        style={{ width: `${project.progress}%`, background: project.color }}
                      >
                        <div className="progress-shine"></div>
                      </div>
                    </div>
                  </div>
                  <div className="project-tasks-section">
                    <div className="tasks-header">
                      <span>📋 Tasks</span>
                      <span>{project.completed}/{project.tasks} Completed</span>
                    </div>
                    <div className="tasks-progress">
                      <div 
                        className="tasks-progress-fill" 
                        style={{ width: `${(project.completed / project.tasks) * 100}%`, background: project.color }}
                      ></div>
                    </div>
                  </div>
                  <button 
                    className="view-project-btn" 
                    style={{ borderColor: project.color, color: project.color }}
                    onClick={() => handleViewProject(project)}
                  >
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "learning" && (
          <div className="learning-tab">
            <div className="learning-header">
              <h2>📚 Learning Journey</h2>
              <p>Track your skill development and course progress</p>
            </div>
            <div className="learning-summary">
              <div className="summary-card">
                <div className="summary-icon">📚</div>
                <div className="summary-info">
                  <div className="summary-value">{learningGoals.length}</div>
                  <div className="summary-label">Active Courses</div>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">⏱️</div>
                <div className="summary-info">
                  <div className="summary-value">{learningGoals.reduce((sum, g) => sum + g.hours, 0)}</div>
                  <div className="summary-label">Total Hours</div>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">✅</div>
                <div className="summary-info">
                  <div className="summary-value">{learningGoals.reduce((sum, g) => sum + g.completed, 0)}</div>
                  <div className="summary-label">Hours Completed</div>
                </div>
              </div>
            </div>
            <div className="learning-grid">
              {learningGoals.map((goal, index) => (
                <div key={goal.id} className="learning-card">
                  <div className="learning-card-header">
                    <h3>{goal.name}</h3>
                    <span className="learning-progress-badge">{goal.progress}%</span>
                  </div>
                  <div className="learning-progress-bar">
                    <div className="learning-progress-fill" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <div className="learning-stats">
                    <div className="stat-item">
                      <span>📊 Progress</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <div className="stat-item">
                      <span>⏱️ Hours</span>
                      <span>{goal.completed}/{goal.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "goals" && (
          <div className="goals-tab">
            <div className="goals-header">
              <h2>🎯 Your Goals & Milestones</h2>
              <p>Track your progress towards achieving your targets</p>
            </div>
            <div className="goals-grid">
              {goals.map((goal, index) => {
                const percentage = (goal.current / goal.target) * 100;
                return (
                  <div key={goal.id} className="goal-card">
                    <div className="goal-header">
                      <h3>{goal.title}</h3>
                      <span className="goal-percentage">{Math.round(percentage)}%</span>
                    </div>
                    <div className="goal-progress-bar">
                      <div className="goal-progress-fill" style={{ width: `${percentage}%` }}></div>
                    </div>
                    <div className="goal-stats">
                      <div className="current">{goal.current.toLocaleString()} {goal.unit}</div>
                      <div className="target">Target: {goal.target.toLocaleString()} {goal.unit}</div>
                    </div>
                    <div className="goal-remaining">
                      {goal.target - goal.current > 0 ? (
                        <span>🚀 {Math.ceil(goal.target - goal.current)} more to go!</span>
                      ) : (
                        <span>🎉 Goal achieved!</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="achievement-banner">
              <div className="achievement-icon">🏆</div>
              <div className="achievement-text">
                <h3>Congratulations!</h3>
                <p>You've achieved 75% of your yearly goals. Keep up the great work!</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="settings-modal-overlay">
          <div className="settings-modal">
            <div className="settings-header">
              <h2>⚙️ Settings</h2>
              <button className="close-settings" onClick={() => setShowSettings(false)}>✕</button>
            </div>
            <div className="settings-content">
              <div className="setting-group">
                <label>Email Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="emailNotif" defaultChecked />
                  <label htmlFor="emailNotif"></label>
                </div>
              </div>
              <div className="setting-group">
                <label>Push Notifications</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="pushNotif" defaultChecked />
                  <label htmlFor="pushNotif"></label>
                </div>
              </div>
              <div className="setting-group">
                <label>Private Profile</label>
                <div className="toggle-switch">
                  <input type="checkbox" id="privateProfile" />
                  <label htmlFor="privateProfile"></label>
                </div>
              </div>
            </div>
            <div className="settings-footer">
              <button className="save-settings" onClick={() => {
                setShowSettings(false);
                showNotification("Settings saved!", "success");
              }}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;