// src/pages/Dashboard.jsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  // State for dashboard data
  const [dashboardData, setDashboardData] = useState({
    totalIdeas: 0,
    totalLikes: 0,
    totalComments: 0,
    totalShares: 0,
    totalViews: 0,
    bookmarks: 0,
    followers: 0,
    following: 0,
    streak: 0,
    achievements: [],
    recentIdeas: [],
    topIdea: null,
    weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
    monthlyActivity: [],
    yearlyActivity: [],
    categoryDistribution: {},
    monthlyGrowth: [],
    notifications: [],
    tasks: []
  });

  const [selectedTimeframe, setSelectedTimeframe] = useState("week");
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [showToast, setShowToast] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allIdeas, setAllIdeas] = useState([]);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Generate activity data based on timeframe
  const generateActivityData = useCallback((ideas, timeframe) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    if (timeframe === "week") {
      // Last 7 days
      const weekData = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        
        const dayIdeas = ideas.filter(idea => {
          const ideaDate = new Date(idea.date || idea.createdAt);
          return ideaDate.getFullYear() === date.getFullYear() &&
                 ideaDate.getMonth() === date.getMonth() &&
                 ideaDate.getDate() === date.getDate();
        });
        
        weekData.push({
          day: dayName,
          ideas: dayIdeas.length,
          likes: dayIdeas.reduce((sum, i) => sum + (i.likes || 0), 0),
          comments: dayIdeas.reduce((sum, i) => sum + (i.comments?.length || 0), 0),
          views: dayIdeas.reduce((sum, i) => sum + (i.views || 0), 0)
        });
      }
      return weekData;
    } else if (timeframe === "month") {
      // Last 30 days
      const monthData = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        const dayIdeas = ideas.filter(idea => {
          const ideaDate = new Date(idea.date || idea.createdAt);
          return ideaDate.getFullYear() === date.getFullYear() &&
                 ideaDate.getMonth() === date.getMonth() &&
                 ideaDate.getDate() === date.getDate();
        });
        
        monthData.push({
          day: `${date.getMonth()+1}/${date.getDate()}`,
          ideas: dayIdeas.length,
          likes: dayIdeas.reduce((sum, i) => sum + (i.likes || 0), 0),
          comments: dayIdeas.reduce((sum, i) => sum + (i.comments?.length || 0), 0),
          views: dayIdeas.reduce((sum, i) => sum + (i.views || 0), 0)
        });
      }
      return monthData;
    } else if (timeframe === "year") {
      // Last 12 months
      const yearData = [];
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      for (let i = 11; i >= 0; i--) {
        const date = new Date(today);
        date.setMonth(date.getMonth() - i);
        
        const monthIdeas = ideas.filter(idea => {
          const ideaDate = new Date(idea.date || idea.createdAt);
          return ideaDate.getFullYear() === date.getFullYear() &&
                 ideaDate.getMonth() === date.getMonth();
        });
        
        yearData.push({
          month: monthNames[date.getMonth()],
          ideas: monthIdeas.length,
          likes: monthIdeas.reduce((sum, i) => sum + (i.likes || 0), 0),
          comments: monthIdeas.reduce((sum, i) => sum + (i.comments?.length || 0), 0),
          views: monthIdeas.reduce((sum, i) => sum + (i.views || 0), 0)
        });
      }
      return yearData;
    }
    return [];
  }, []);

  // Load dashboard data
  useEffect(() => {
    const loadDashboardData = () => {
      setIsLoading(true);

      // Load ideas from localStorage
      const storedIdeas = localStorage.getItem("userIdeas");
      let ideas = [];
      if (storedIdeas) {
        try {
          ideas = JSON.parse(storedIdeas);
        } catch (e) {
          ideas = [];
        }
      }
      setAllIdeas(ideas);

      // Load bookmarks
      const storedBookmarks = localStorage.getItem("bookmarkedIdeas");
      let bookmarks = [];
      if (storedBookmarks) {
        try {
          bookmarks = JSON.parse(storedBookmarks);
        } catch (e) {
          bookmarks = [];
        }
      }

      // Load profile stats
      const storedStats = localStorage.getItem("profileStats");
      let profileStats = {};
      if (storedStats) {
        try {
          profileStats = JSON.parse(storedStats);
        } catch (e) {
          profileStats = {};
        }
      }

      // Calculate stats
      const totalIdeas = ideas.length;
      const totalLikes = ideas.reduce((sum, idea) => sum + (idea.likes || 0), 0);
      const totalComments = ideas.reduce((sum, idea) => sum + (idea.comments?.length || 0), 0);
      const totalShares = ideas.reduce((sum, idea) => sum + (idea.shares || 0), 0);
      const totalViews = ideas.reduce((sum, idea) => sum + (idea.views || 0), 0);

      // Get top idea
      const topIdea = ideas.length > 0 ? ideas.reduce((a, b) => (a.likes || 0) > (b.likes || 0) ? a : b) : null;

      // Get recent ideas (last 5)
      const recentIdeas = [...ideas]
        .sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt))
        .slice(0, 5);

      // Calculate category distribution
      const categoryDistribution = {};
      ideas.forEach(idea => {
        const cat = idea.category || "Uncategorized";
        categoryDistribution[cat] = (categoryDistribution[cat] || 0) + 1;
      });

      // Generate activity data for all timeframes
      const weeklyActivity = generateActivityData(ideas, "week");
      const monthlyActivity = generateActivityData(ideas, "month");
      const yearlyActivity = generateActivityData(ideas, "year");

      // Generate monthly growth (simulated)
      const monthlyGrowth = [
        { month: "Jan", ideas: 5, likes: 45 },
        { month: "Feb", ideas: 8, likes: 67 },
        { month: "Mar", ideas: 12, likes: 89 },
        { month: "Apr", ideas: 7, likes: 56 },
        { month: "May", ideas: 15, likes: 123 },
        { month: "Jun", ideas: 10, likes: 78 }
      ];

      // Achievements
      const achievements = [
        { id: 1, title: "First Idea", description: "Posted your first idea", icon: "💡", unlocked: totalIdeas >= 1, progress: totalIdeas >= 1 ? 100 : 0 },
        { id: 2, title: "Idea Creator", description: "Posted 5 ideas", icon: "🚀", unlocked: totalIdeas >= 5, progress: Math.min((totalIdeas / 5) * 100, 100) },
        { id: 3, title: "Idea Master", description: "Posted 10 ideas", icon: "🏆", unlocked: totalIdeas >= 10, progress: Math.min((totalIdeas / 10) * 100, 100) },
        { id: 4, title: "Popular Creator", description: "Get 100 total likes", icon: "❤️", unlocked: totalLikes >= 100, progress: Math.min((totalLikes / 100) * 100, 100) },
        { id: 5, title: "Influencer", description: "Get 500 total likes", icon: "⭐", unlocked: totalLikes >= 500, progress: Math.min((totalLikes / 500) * 100, 100) },
        { id: 6, title: "Community Builder", description: "Get 50 comments", icon: "💬", unlocked: totalComments >= 50, progress: Math.min((totalComments / 50) * 100, 100) },
        { id: 7, title: "Bookmark Collector", description: "Save 10 bookmarks", icon: "🔖", unlocked: bookmarks.length >= 10, progress: Math.min((bookmarks.length / 10) * 100, 100) },
        { id: 8, title: "Viral Idea", description: "Get 1000 views on an idea", icon: "🔥", unlocked: ideas.some(i => (i.views || 0) >= 1000), progress: ideas.some(i => (i.views || 0) >= 1000) ? 100 : 0 }
      ];

      // Notifications
      const notifications = [
        { id: 1, type: "success", message: "Your idea is trending! 🔥", time: "2 hours ago", read: false },
        { id: 2, type: "info", message: "You received 10 new likes on your latest idea", time: "5 hours ago", read: false },
        { id: 3, type: "success", message: "Achievement unlocked: Idea Creator! 🏆", time: "1 day ago", read: true },
        { id: 4, type: "info", message: "New follower: Sarah Chen", time: "2 days ago", read: true }
      ];

      // Tasks
      const tasks = [
        { id: 1, title: "Post your first idea", completed: totalIdeas >= 1 },
        { id: 2, title: "Get 50 likes on your ideas", completed: totalLikes >= 50 },
        { id: 3, title: "Save your first bookmark", completed: bookmarks.length >= 1 },
        { id: 4, title: "Follow 5 innovators", completed: (profileStats.following || 0) >= 5 },
        { id: 5, title: "Get featured in trending", completed: ideas.some(i => (i.views || 0) >= 500) }
      ];

      setDashboardData({
        totalIdeas,
        totalLikes,
        totalComments,
        totalShares,
        totalViews,
        bookmarks: bookmarks.length,
        followers: profileStats.followers || 0,
        following: profileStats.following || 0,
        streak: Math.min(totalIdeas + totalLikes, 30),
        achievements,
        recentIdeas,
        topIdea,
        weeklyActivity,
        monthlyActivity,
        yearlyActivity,
        categoryDistribution,
        monthlyGrowth,
        notifications,
        tasks
      });

      setIsLoading(false);
    };

    loadDashboardData();

    // Listen for data updates
    const handleUpdate = () => {
      loadDashboardData();
    };

    window.addEventListener('ideaPosted', handleUpdate);
    window.addEventListener('profileUpdate', handleUpdate);
    window.addEventListener('bookmarkAdded', handleUpdate);
    window.addEventListener('bookmarkRemoved', handleUpdate);

    return () => {
      window.removeEventListener('ideaPosted', handleUpdate);
      window.removeEventListener('profileUpdate', handleUpdate);
      window.removeEventListener('bookmarkAdded', handleUpdate);
      window.removeEventListener('bookmarkRemoved', handleUpdate);
    };
  }, [generateActivityData]);

  // Get activity data based on selected timeframe
  const getActivityData = useMemo(() => {
    if (selectedTimeframe === "week") {
      return dashboardData.weeklyActivity;
    } else if (selectedTimeframe === "month") {
      return dashboardData.monthlyActivity;
    } else if (selectedTimeframe === "year") {
      return dashboardData.yearlyActivity;
    }
    return dashboardData.weeklyActivity;
  }, [selectedTimeframe, dashboardData.weeklyActivity, dashboardData.monthlyActivity, dashboardData.yearlyActivity]);

  // Get chart labels based on timeframe
  const getChartLabels = useMemo(() => {
    if (selectedTimeframe === "week") {
      return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    } else if (selectedTimeframe === "month") {
      const labels = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(`${date.getMonth()+1}/${date.getDate()}`);
      }
      return labels;
    } else if (selectedTimeframe === "year") {
      return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    }
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }, [selectedTimeframe]);

  // Get max value for chart
  const getMaxValue = useMemo(() => {
    const values = getActivityData.map(item => item.ideas || 0);
    return Math.max(...values, 1);
  }, [getActivityData]);

  // Format number
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Get achievement color
  const getAchievementColor = (unlocked) => {
    return unlocked ? '#34d399' : '#64748b';
  };

  // Get progress color
  const getProgressColor = (progress) => {
    if (progress >= 75) return '#34d399';
    if (progress >= 50) return '#f59e0b';
    return '#ef4444';
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="dashboard-page">
        <Navbar />
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Navbar */}
      <Navbar />

      {/* Toast Notification */}
      {showToast && (
        <div className={`toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

      {/* Animated Background */}
      <div className="dashboard-bg">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>
      </div>

      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-left">
            <h1>
              <span className="header-icon">📊</span>
              Dashboard
            </h1>
            <p className="header-subtitle">Your creative journey at a glance</p>
          </div>
          <div className="header-right">
            <div className="streak-badge">
              <span className="streak-icon">🔥</span>
              <span className="streak-count">{dashboardData.streak} day streak</span>
            </div>
            <button 
              className="refresh-btn"
              onClick={() => {
                window.location.reload();
                showNotification("Dashboard refreshed! 🔄", "info");
              }}
            >
              ⟳
            </button>
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="timeframe-selector">
          <button 
            className={`timeframe-btn ${selectedTimeframe === "week" ? "active" : ""}`}
            onClick={() => setSelectedTimeframe("week")}
          >
            📅 Week
          </button>
          <button 
            className={`timeframe-btn ${selectedTimeframe === "month" ? "active" : ""}`}
            onClick={() => setSelectedTimeframe("month")}
          >
            📅 Month
          </button>
          <button 
            className={`timeframe-btn ${selectedTimeframe === "year" ? "active" : ""}`}
            onClick={() => setSelectedTimeframe("year")}
          >
            📅 Year
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <span className="stat-icon">💡</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.totalIdeas)}</h3>
              <p className="stat-label">Total Ideas</p>
              <div className="stat-change positive">
                ↑ 12% this month
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.15)' }}>
              <span className="stat-icon">❤️</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.totalLikes)}</h3>
              <p className="stat-label">Total Likes</p>
              <div className="stat-change positive">
                ↑ 8% this month
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.15)' }}>
              <span className="stat-icon">💬</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.totalComments)}</h3>
              <p className="stat-label">Comments</p>
              <div className="stat-change positive">
                ↑ 15% this month
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: 'rgba(251, 191, 36, 0.15)' }}>
              <span className="stat-icon">👁️</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.totalViews)}</h3>
              <p className="stat-label">Total Views</p>
              <div className="stat-change positive">
                ↑ 23% this month
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
              <span className="stat-icon">🔄</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.totalShares)}</h3>
              <p className="stat-label">Shares</p>
              <div className="stat-change positive">
                ↑ 5% this month
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: 'rgba(168, 85, 247, 0.15)' }}>
              <span className="stat-icon">🔖</span>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{formatNumber(dashboardData.bookmarks)}</h3>
              <p className="stat-label">Bookmarks</p>
              <div className="stat-change positive">
                ↑ 18% this month
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="dashboard-grid">
          {/* Activity Chart */}
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">📈</span>
                Activity
              </h3>
              <span className="card-badge">
                {selectedTimeframe === "week" ? "This week" : 
                 selectedTimeframe === "month" ? "This month" : 
                 "This year"}
              </span>
            </div>
            <div className="chart-container">
              <div className="chart-bars">
                {getActivityData.map((item, index) => {
                  const value = item.ideas || 0;
                  const height = getMaxValue > 0 ? (value / getMaxValue) * 100 : 0;
                  const label = selectedTimeframe === "week" ? item.day : 
                               selectedTimeframe === "month" ? item.day : 
                               item.month;
                  return (
                    <div key={index} className="chart-bar-wrapper">
                      <div 
                        className="chart-bar" 
                        style={{ height: `${height}%` }}
                      >
                        <span className="chart-bar-value">{value}</span>
                      </div>
                      <span className="chart-bar-label">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="chart-legend">
              <span>📊 {getActivityData.reduce((sum, item) => sum + (item.ideas || 0), 0)} total ideas</span>
              <span>❤️ {getActivityData.reduce((sum, item) => sum + (item.likes || 0), 0)} likes</span>
              <span>💬 {getActivityData.reduce((sum, item) => sum + (item.comments || 0), 0)} comments</span>
            </div>
          </div>

          {/* Top Idea */}
          <div className="dashboard-card top-idea-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">🏆</span>
                Top Idea
              </h3>
              <span className="card-badge">Most Liked</span>
            </div>
            {dashboardData.topIdea ? (
              <div className="top-idea-content">
                <div className="top-idea-icon">💡</div>
                <div className="top-idea-info">
                  <h4>{dashboardData.topIdea.title}</h4>
                  <p>{dashboardData.topIdea.desc?.substring(0, 80)}...</p>
                  <div className="top-idea-stats">
                    <span>❤️ {dashboardData.topIdea.likes || 0}</span>
                    <span>💬 {dashboardData.topIdea.comments?.length || 0}</span>
                    <span>👁️ {dashboardData.topIdea.views || 0}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-top-idea">
                <span className="empty-icon">💭</span>
                <p>No ideas yet. Post your first idea!</p>
              </div>
            )}
          </div>
        </div>

        {/* Second Grid Row */}
        <div className="dashboard-grid">
          {/* Category Distribution */}
          <div className="dashboard-card category-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">📂</span>
                Category Distribution
              </h3>
            </div>
            <div className="category-list">
              {Object.keys(dashboardData.categoryDistribution).length > 0 ? (
                Object.entries(dashboardData.categoryDistribution)
                  .sort((a, b) => b[1] - a[1])
                  .map(([category, count]) => {
                    const percentage = (count / dashboardData.totalIdeas) * 100;
                    const colors = {
                      "AI & ML": "#8b5cf6",
                      "Sustainability": "#34d399",
                      "HealthTech": "#f87171",
                      "Web3": "#ec4899",
                      "Consumer Tech": "#fbbf24",
                      "Productivity": "#60a5fa",
                      "General": "#94a3b8"
                    };
                    const color = colors[category] || "#6366f1";
                    return (
                      <div key={category} className="category-item">
                        <div className="category-info">
                          <span className="category-name">{category}</span>
                          <span className="category-count">{count} ideas</span>
                        </div>
                        <div className="category-bar">
                          <div 
                            className="category-fill" 
                            style={{ 
                              width: `${percentage}%`, 
                              background: color 
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
              ) : (
                <div className="empty-category">
                  <span>📭</span>
                  <p>No categories yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Ideas */}
          <div className="dashboard-card recent-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">🕐</span>
                Recent Ideas
              </h3>
              <button 
                className="view-all-btn"
                onClick={() => navigate('/myideas')}
              >
                View All →
              </button>
            </div>
            <div className="recent-list">
              {dashboardData.recentIdeas.length > 0 ? (
                dashboardData.recentIdeas.map((idea, index) => (
                  <div 
                    key={idea.id} 
                    className="recent-item"
                    onClick={() => navigate('/myideas')}
                  >
                    <span className="recent-icon">💡</span>
                    <div className="recent-info">
                      <h4>{idea.title}</h4>
                      <div className="recent-meta">
                        <span>❤️ {idea.likes || 0}</span>
                        <span>💬 {idea.comments?.length || 0}</span>
                        <span>📅 {new Date(idea.date || idea.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-recent">
                  <span>📝</span>
                  <p>No recent ideas</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Third Grid Row - Achievements & Tasks */}
        <div className="dashboard-grid">
          {/* Achievements */}
          <div className="dashboard-card achievements-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">🏅</span>
                Achievements
              </h3>
              <span className="card-badge">
                {dashboardData.achievements.filter(a => a.unlocked).length}/{dashboardData.achievements.length}
              </span>
            </div>
            <div className="achievements-grid">
              {dashboardData.achievements.slice(0, 6).map((achievement) => (
                <div 
                  key={achievement.id} 
                  className={`achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                  onClick={() => {
                    setSelectedAchievement(achievement);
                    setShowAchievementModal(true);
                  }}
                >
                  <div className="achievement-icon">{achievement.icon}</div>
                  <div className="achievement-info">
                    <h4>{achievement.title}</h4>
                    <div className="achievement-progress">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${achievement.progress}%`,
                          background: getProgressColor(achievement.progress)
                        }}
                      />
                    </div>
                    <span className="achievement-status">
                      {achievement.unlocked ? '✅ Unlocked' : `${Math.round(achievement.progress)}%`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="dashboard-card tasks-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">✅</span>
                Tasks
              </h3>
              <span className="card-badge">
                {dashboardData.tasks.filter(t => t.completed).length}/{dashboardData.tasks.length}
              </span>
            </div>
            <div className="tasks-list">
              {dashboardData.tasks.map((task) => (
                <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <div className="task-check">
                    {task.completed ? '✅' : '⬜'}
                  </div>
                  <div className="task-info">
                    <h4>{task.title}</h4>
                    <span className="task-status">
                      {task.completed ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="dashboard-card notifications-card">
          <div className="card-header">
            <h3>
              <span className="card-icon">🔔</span>
              Notifications
            </h3>
            <button 
              className="mark-read-btn"
              onClick={() => showNotification("All notifications marked as read 📬", "info")}
            >
              Mark all read
            </button>
          </div>
          <div className="notifications-list">
            {dashboardData.notifications.length > 0 ? (
              dashboardData.notifications.map((notif) => (
                <div key={notif.id} className={`notification-item ${notif.read ? 'read' : 'unread'}`}>
                  <div className={`notification-dot ${notif.type}`}></div>
                  <div className="notification-content">
                    <p>{notif.message}</p>
                    <span className="notification-time">{notif.time}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-notifications">
                <span>🔕</span>
                <p>No notifications</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>⚡ Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn" onClick={() => navigate('/post')}>
              <span className="action-icon">✍️</span>
              <span>New Idea</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/myideas')}>
              <span className="action-icon">💡</span>
              <span>My Ideas</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/bookmark')}>
              <span className="action-icon">🔖</span>
              <span>Bookmarks</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/profile')}>
              <span className="action-icon">👤</span>
              <span>Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Achievement Modal */}
      {showAchievementModal && selectedAchievement && (
        <div className="modal-overlay" onClick={() => setShowAchievementModal(false)}>
          <div className="achievement-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAchievementModal(false)}>✕</button>
            <div className="modal-content">
              <div className="modal-achievement-icon" style={{ 
                fontSize: '72px',
                opacity: selectedAchievement.unlocked ? 1 : 0.3
              }}>
                {selectedAchievement.icon}
              </div>
              <h2>{selectedAchievement.title}</h2>
              <p>{selectedAchievement.description}</p>
              <div className="modal-progress">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{Math.round(selectedAchievement.progress)}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${selectedAchievement.progress}%`,
                      background: getProgressColor(selectedAchievement.progress)
                    }}
                  />
                </div>
              </div>
              <div className="modal-status">
                {selectedAchievement.unlocked ? (
                  <span className="status-unlocked">🎉 Achievement Unlocked!</span>
                ) : (
                  <span className="status-locked">🔒 Keep going to unlock this achievement</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;