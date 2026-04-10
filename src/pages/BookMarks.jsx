// src/components/Bookmarks.jsx
import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import "./BookMarks.css";

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([
    {
      id: 1,
      title: "AI Resume Builder",
      description: "Smart resume generator with ATS optimization that helps you land your dream job. Includes keyword matching and format optimization.",
      category: "Productivity",
      date: "2024-01-15T10:30:00Z",
      icon: "📄",
      tags: ["AI", "Career", "Resume"],
      isStarred: true,
      views: 1240,
      author: "TechInnovate",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Voice Note to Task Converter",
      description: "Convert voice recordings into actionable tasks with AI-powered transcription and smart categorization.",
      category: "AI Tools",
      date: "2024-01-08T14:20:00Z",
      icon: "🎙️",
      tags: ["Voice", "Productivity", "AI"],
      isStarred: false,
      views: 890,
      author: "VoiceTech Labs",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "Virtual Interior Designer",
      description: "Upload room photo and get instant design suggestions with AR preview. Try different furniture and colors before buying.",
      category: "Design",
      date: "2023-12-28T09:15:00Z",
      icon: "🏠",
      tags: ["Design", "AR", "Home"],
      isStarred: true,
      views: 2100,
      author: "DesignAI",
      readTime: "7 min read"
    },
    {
      id: 4,
      title: "Smart Expense Tracker",
      description: "Automatically categorize expenses and get insights on your spending habits with AI-powered analytics.",
      category: "Finance",
      date: "2024-01-10T16:45:00Z",
      icon: "💰",
      tags: ["Finance", "Budget", "Analytics"],
      isStarred: false,
      views: 567,
      author: "FinTech Solutions",
      readTime: "4 min read"
    },
    {
      id: 5,
      title: "Code Review Assistant",
      description: "AI-powered code review tool that catches bugs and suggests improvements in real-time.",
      category: "Development",
      date: "2024-01-12T11:00:00Z",
      icon: "💻",
      tags: ["Development", "AI", "Code"],
      isStarred: true,
      views: 3420,
      author: "DevAI",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Mental Health Chatbot",
      description: "24/7 AI-powered mental health support with cognitive behavioral therapy techniques.",
      category: "Healthcare",
      date: "2024-01-14T08:00:00Z",
      icon: "🧠",
      tags: ["Health", "AI", "Wellness"],
      isStarred: false,
      views: 2150,
      author: "WellnessAI",
      readTime: "8 min read"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [animateRemove, setAnimateRemove] = useState(null);
  const [showToast, setShowToast] = useState(null);
  const [selectedBookmark, setSelectedBookmark] = useState(null);
  
  const searchInputRef = useRef(null);
  const modalRef = useRef(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(bookmarks.map(b => b.category))];
    return cats;
  }, [bookmarks]);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Filter and sort bookmarks
  const filteredAndSortedBookmarks = useMemo(() => {
    let filtered = bookmarks.filter(bookmark => {
      const matchesSearch = searchTerm === "" ||
        bookmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bookmark.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bookmark.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        bookmark.author.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || bookmark.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort bookmarks
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "date":
          comparison = new Date(b.date) - new Date(a.date);
          break;
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "views":
          comparison = b.views - a.views;
          break;
        default:
          comparison = 0;
      }
      return sortOrder === "asc" ? -comparison : comparison;
    });

    return filtered;
  }, [bookmarks, searchTerm, selectedCategory, sortBy, sortOrder]);

  // Remove bookmark with animation
  const removeBookmark = useCallback((id) => {
    setAnimateRemove(id);
    setTimeout(() => {
      setBookmarks(prev => prev.filter(item => item.id !== id));
      setShowDeleteConfirm(null);
      setAnimateRemove(null);
      showNotification("Bookmark removed successfully", "success");
    }, 300);
  }, [showNotification]);

  // Toggle star
  const toggleStar = useCallback((id) => {
    setBookmarks(prev => prev.map(bookmark =>
      bookmark.id === id 
        ? { ...bookmark, isStarred: !bookmark.isStarred }
        : bookmark
    ));
    const bookmark = bookmarks.find(b => b.id === id);
    showNotification(
      bookmark?.isStarred ? "Removed from favorites" : "Added to favorites",
      "info"
    );
  }, [bookmarks, showNotification]);

  // Format date with relative time
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  // Handle keyboard shortcuts
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Escape') {
      setSearchTerm("");
      setSelectedBookmark(null);
      searchInputRef.current?.blur();
    }
    if (e.key === '/' && !e.ctrlKey) {
      e.preventDefault();
      searchInputRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // Close modal on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setSelectedBookmark(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      Productivity: "#10b981",
      "AI Tools": "#8b5cf6",
      Design: "#f59e0b",
      Finance: "#ef4444",
      Development: "#3b82f6",
      Healthcare: "#06b6d4"
    };
    return colors[category] || "#6b7280";
  };

  // Get category gradient
  const getCategoryGradient = (category) => {
    const gradients = {
      Productivity: "linear-gradient(135deg, #10b981, #34d399)",
      "AI Tools": "linear-gradient(135deg, #8b5cf6, #a78bfa)",
      Design: "linear-gradient(135deg, #f59e0b, #fbbf24)",
      Finance: "linear-gradient(135deg, #ef4444, #f87171)",
      Development: "linear-gradient(135deg, #3b82f6, #60a5fa)",
      Healthcare: "linear-gradient(135deg, #06b6d4, #22d3ee)"
    };
    return gradients[category] || "linear-gradient(135deg, #6366f1, #ec4899)";
  };

  // Stats
  const stats = useMemo(() => ({
    total: bookmarks.length,
    starred: bookmarks.filter(b => b.isStarred).length,
    categories: new Set(bookmarks.map(b => b.category)).size,
    totalViews: bookmarks.reduce((sum, b) => sum + b.views, 0),
    recentCount: bookmarks.filter(b => new Date(b.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length
  }), [bookmarks]);

  return (
    <div className="bookmarks-app">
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
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <span className="stat-icon">🔖</span>
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{stats.total}</h3>
            <p className="stat-label">Total Bookmarks</p>
          </div>
          <div className="stat-trend up">
            ↑ {stats.recentCount} new
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <span className="stat-icon">⭐</span>
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{stats.starred}</h3>
            <p className="stat-label">Starred Items</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <span className="stat-icon">📁</span>
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{stats.categories}</h3>
            <p className="stat-label">Categories</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <span className="stat-icon">👁️</span>
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{stats.totalViews.toLocaleString()}</h3>
            <p className="stat-label">Total Views</p>
          </div>
        </div>
      </div>

      <div className="bookmarks-container">
        <div className="bookmarks-header">
          <div className="header-top">
            <div className="title-section">
              <h2 className="glow-text">
                <span className="title-icon">🔖</span>
                My Bookmarks
              </h2>
              <p className="subtitle">Save and organize your favorite ideas</p>
            </div>
            <div className="view-controls">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              >
                ⊞
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              >
                ☰
              </button>
            </div>
          </div>

          <div className="controls-bar">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search bookmarks by title, description, tags, or author... (Press '/' to focus)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bookmark-search"
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
              <div className="search-shortcut">Press ESC to clear</div>
            </div>

            <div className="filters">
              <select 
                className="filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select 
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
                <option value="views">Sort by Views</option>
              </select>

              <button 
                className={`sort-order-btn ${sortOrder}`}
                onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                aria-label={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>
        </div>

        {filteredAndSortedBookmarks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No bookmarks found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button 
              className="reset-btn"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setSortBy("date");
                setSortOrder("desc");
              }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="results-info">
              <div className="results-count">
                <span className="count-number">{filteredAndSortedBookmarks.length}</span>
                <span className="count-text">bookmarks found</span>
              </div>
              <div className="results-actions">
                <button className="export-btn" onClick={() => showNotification("Export feature coming soon!", "info")}>
                  📥 Export
                </button>
              </div>
            </div>
            
            <div className={`bookmarks-${viewMode}`}>
              {filteredAndSortedBookmarks.map((bookmark, index) => (
                <div 
                  key={bookmark.id} 
                  className={`bookmark-card ${viewMode}-view ${animateRemove === bookmark.id ? 'removing' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => setSelectedBookmark(bookmark)}
                >
                  <div className="card-glow"></div>
                  
                  <div className="card-header">
                    <div className="bookmark-icon" style={{ background: getCategoryGradient(bookmark.category) }}>
                      {bookmark.icon}
                    </div>
                    <div className="header-actions">
                      <button 
                        className={`star-btn ${bookmark.isStarred ? 'starred' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(bookmark.id);
                        }}
                        aria-label={bookmark.isStarred ? "Remove star" : "Add star"}
                      >
                        {bookmark.isStarred ? "★" : "☆"}
                      </button>
                    </div>
                  </div>

                  <div className="bookmark-content">
                    <div className="content-header">
                      <h3 onClick={(e) => {
                        e.stopPropagation();
                        setSelectedBookmark(bookmark);
                      }}>{bookmark.title}</h3>
                      <span 
                        className="category-badge"
                        style={{ background: `${getCategoryColor(bookmark.category)}20`, color: getCategoryColor(bookmark.category) }}
                      >
                        {bookmark.category}
                      </span>
                    </div>
                    
                    <p className="bookmark-description">{bookmark.description}</p>
                    
                    <div className="author-info">
                      <span className="author-icon">👤</span>
                      <span className="author-name">{bookmark.author}</span>
                      <span className="read-time">• {bookmark.readTime}</span>
                    </div>
                    
                    <div className="tags-section">
                      {bookmark.tags.map(tag => (
                        <span key={tag} className="tag" onClick={(e) => {
                          e.stopPropagation();
                          setSearchTerm(tag);
                        }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="bookmark-meta">
                      <div className="meta-left">
                        <div className="meta-item">
                          <span className="meta-icon">📅</span>
                          <span>{formatDate(bookmark.date)}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-icon">👁️</span>
                          <span>{bookmark.views.toLocaleString()} views</span>
                        </div>
                      </div>
                      <div className="meta-right">
                        {showDeleteConfirm === bookmark.id ? (
                          <div className="confirm-delete" onClick={(e) => e.stopPropagation()}>
                            <button 
                              className="confirm-yes"
                              onClick={() => removeBookmark(bookmark.id)}
                            >
                              ✓
                            </button>
                            <button 
                              className="confirm-no"
                              onClick={() => setShowDeleteConfirm(null)}
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <button 
                            className="delete-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowDeleteConfirm(bookmark.id);
                            }}
                            aria-label="Delete bookmark"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="card-hover-effect"></div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Bookmark Detail Modal */}
      {selectedBookmark && (
        <div className="modal-overlay">
          <div className="bookmark-modal" ref={modalRef}>
            <button className="modal-close" onClick={() => setSelectedBookmark(null)}>✕</button>
            
            <div className="modal-header">
              <div className="modal-icon" style={{ background: getCategoryGradient(selectedBookmark.category) }}>
                {selectedBookmark.icon}
              </div>
              <div className="modal-title-section">
                <h2>{selectedBookmark.title}</h2>
                <div className="modal-meta">
                  <span className="modal-category" style={{ background: `${getCategoryColor(selectedBookmark.category)}20`, color: getCategoryColor(selectedBookmark.category) }}>
                    {selectedBookmark.category}
                  </span>
                  <span>📅 {formatDate(selectedBookmark.date)}</span>
                  <span>👁️ {selectedBookmark.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-author">
                <span className="author-label">Author:</span>
                <span className="author-name">{selectedBookmark.author}</span>
                <span className="read-time">{selectedBookmark.readTime}</span>
              </div>
              
              <p className="modal-description">{selectedBookmark.description}</p>
              
              <div className="modal-tags">
                <strong>Tags:</strong>
                <div className="tags-list">
                  {selectedBookmark.tags.map(tag => (
                    <span key={tag} className="modal-tag">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className={`modal-star-btn ${selectedBookmark.isStarred ? 'starred' : ''}`}
                onClick={() => {
                  toggleStar(selectedBookmark.id);
                  setSelectedBookmark(null);
                }}
              >
                {selectedBookmark.isStarred ? "★ Remove from favorites" : "☆ Add to favorites"}
              </button>
              <button 
                className="modal-share-btn"
                onClick={() => {
                  navigator.clipboard.writeText(`Check out: ${selectedBookmark.title}`);
                  showNotification("Link copied to clipboard!", "success");
                  setSelectedBookmark(null);
                }}
              >
                📤 Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;