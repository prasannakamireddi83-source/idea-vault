// src/pages/BookMarks.jsx
import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import Navbar from "../components/NavBar";
import "./BookMarks.css";

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [animateRemove, setAnimateRemove] = useState(null);
  const [showToast, setShowToast] = useState(null);
  const [selectedBookmark, setSelectedBookmark] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [showBrowseModal, setShowBrowseModal] = useState(false);
  const [browseSearch, setBrowseSearch] = useState("");
  const [browseCategory, setBrowseCategory] = useState("All");
  const [browseSort, setBrowseSort] = useState("newest");
  const [selectedIdea, setSelectedIdea] = useState(null);
  
  const searchInputRef = useRef(null);
  const modalRef = useRef(null);
  const containerRef = useRef(null);
  const browseModalRef = useRef(null);

  // Sample ideas for browsing
  const sampleIdeas = [
    {
      id: 101,
      title: "AI-Powered Personal Finance Assistant",
      description: "An intelligent assistant that analyzes spending patterns, predicts future expenses, and provides personalized savings recommendations using machine learning.",
      category: "AI & ML",
      icon: "💰",
      tags: ["AI", "Finance", "Machine Learning"],
      author: "TechFinance AI",
      likes: 245,
      views: 3450,
      date: "2026-03-15"
    },
    {
      id: 102,
      title: "Sustainable Urban Farming System",
      description: "Vertical farming solution using IoT sensors and AI to optimize plant growth in urban environments with minimal water and energy usage.",
      category: "Sustainability",
      icon: "🌱",
      tags: ["Sustainability", "IoT", "Farming"],
      author: "EcoTech Innovations",
      likes: 189,
      views: 2780,
      date: "2026-03-20"
    },
    {
      id: 103,
      title: "Virtual Reality Therapy Platform",
      description: "Immersive VR platform for mental health therapy with guided sessions, anxiety management, and phobia treatment in controlled virtual environments.",
      category: "HealthTech",
      icon: "🧠",
      tags: ["VR", "Mental Health", "Therapy"],
      author: "MindfulVR",
      likes: 312,
      views: 4560,
      date: "2026-03-25"
    },
    {
      id: 104,
      title: "Decentralized Social Media Protocol",
      description: "Blockchain-based social media where users own their data, content is censorship-resistant, and creators are fairly rewarded for their contributions.",
      category: "Web3",
      icon: "🌐",
      tags: ["Blockchain", "Social Media", "Web3"],
      author: "Web3 Social",
      likes: 267,
      views: 3890,
      date: "2026-03-28"
    },
    {
      id: 105,
      title: "Smart Home Energy Optimizer",
      description: "AI system that learns your energy usage patterns and automatically optimizes heating, cooling, and appliance usage to reduce bills and carbon footprint.",
      category: "Consumer Tech",
      icon: "🏠",
      tags: ["IoT", "AI", "Energy"],
      author: "GreenHome AI",
      likes: 156,
      views: 2340,
      date: "2026-04-01"
    },
    {
      id: 106,
      title: "AI Code Review Assistant",
      description: "Advanced code review tool that catches bugs, suggests optimizations, and provides security vulnerability detection in real-time.",
      category: "Development",
      icon: "💻",
      tags: ["Development", "AI", "Code"],
      author: "DevAI Labs",
      likes: 423,
      views: 5670,
      date: "2026-04-05"
    }
  ];

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Navigate with animation
  const navigateWithAnimation = useCallback((path) => {
    setIsNavigating(true);
    showNotification("🚀 Exploring ideas...", "info");
    
    setTimeout(() => {
      window.location.href = path;
    }, 500);
  }, []);

  // Load bookmarks from localStorage
  useEffect(() => {
    const loadBookmarks = () => {
      setIsLoading(true);
      const storedBookmarks = localStorage.getItem("bookmarkedIdeas");
      if (storedBookmarks) {
        try {
          const parsedBookmarks = JSON.parse(storedBookmarks);
          const formattedBookmarks = parsedBookmarks.map(item => ({
            id: item.id,
            title: item.title,
            description: item.description || item.desc || "No description available",
            category: item.category || "General",
            date: item.date || new Date().toISOString(),
            icon: item.icon || "💡",
            tags: item.tags || [],
            isStarred: item.isStarred || false,
            views: item.views || 0,
            author: item.author || "Unknown",
            readTime: item.readTime || "3 min read",
            color: item.color || getRandomColor()
          }));
          setBookmarks(formattedBookmarks);
          
          if (formattedBookmarks.length > 0) {
            setTimeout(() => {
              showNotification(`📚 You have ${formattedBookmarks.length} saved ideas!`, "success");
            }, 500);
          }
        } catch (error) {
          console.error("Error loading bookmarks:", error);
          setBookmarks([]);
        }
      }
      setIsLoading(false);
    };

    loadBookmarks();

    const handleBookmarkAdded = (event) => {
      const bookmarkData = event.detail;
      if (bookmarkData) {
        const formattedBookmark = {
          id: bookmarkData.id || Date.now(),
          title: bookmarkData.title,
          description: bookmarkData.description || bookmarkData.desc || "No description available",
          category: bookmarkData.category || "General",
          date: bookmarkData.date || new Date().toISOString(),
          icon: bookmarkData.icon || "💡",
          tags: bookmarkData.tags || [],
          isStarred: bookmarkData.isStarred || false,
          views: bookmarkData.views || 0,
          author: bookmarkData.author || "Current User",
          readTime: bookmarkData.readTime || "3 min read",
          color: getRandomColor()
        };

        setBookmarks(prev => {
          if (prev.some(b => b.id === formattedBookmark.id)) return prev;
          return [formattedBookmark, ...prev];
        });

        showNotification("✨ Bookmark added successfully!", "success");
      }
    };

    const handleBookmarkRemoved = (event) => {
      const { id } = event.detail;
      if (id) {
        setBookmarks(prev => prev.filter(b => b.id !== id));
        showNotification("🗑️ Bookmark removed", "info");
      }
    };

    window.addEventListener('bookmarkAdded', handleBookmarkAdded);
    window.addEventListener('bookmarkRemoved', handleBookmarkRemoved);
    
    return () => {
      window.removeEventListener('bookmarkAdded', handleBookmarkAdded);
      window.removeEventListener('bookmarkRemoved', handleBookmarkRemoved);
    };
  }, [showNotification]);

  const getRandomColor = () => {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#06b6d4'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(bookmarks.map(b => b.category))];
    return cats;
  }, [bookmarks]);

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

  // Filter and sort browse ideas
  const filteredBrowseIdeas = useMemo(() => {
    let filtered = sampleIdeas.filter(idea => {
      const matchesSearch = browseSearch === "" ||
        idea.title.toLowerCase().includes(browseSearch.toLowerCase()) ||
        idea.description.toLowerCase().includes(browseSearch.toLowerCase()) ||
        idea.tags.some(tag => tag.toLowerCase().includes(browseSearch.toLowerCase())) ||
        idea.author.toLowerCase().includes(browseSearch.toLowerCase());
      
      const matchesCategory = browseCategory === "All" || idea.category === browseCategory;
      
      return matchesSearch && matchesCategory;
    });

    filtered.sort((a, b) => {
      switch (browseSort) {
        case "newest":
          return new Date(b.date) - new Date(a.date);
        case "popular":
          return b.likes - a.likes;
        case "views":
          return b.views - a.views;
        default:
          return 0;
      }
    });

    return filtered;
  }, [browseSearch, browseCategory, browseSort]);

  // Get browse categories
  const browseCategories = useMemo(() => {
    return ["All", ...new Set(sampleIdeas.map(idea => idea.category))];
  }, []);

  // Remove bookmark
  const removeBookmark = useCallback((id) => {
    setAnimateRemove(id);
    setTimeout(() => {
      const updatedBookmarks = bookmarks.filter(item => item.id !== id);
      setBookmarks(updatedBookmarks);
      setShowDeleteConfirm(null);
      setAnimateRemove(null);
      
      window.dispatchEvent(new CustomEvent('bookmarkRemoved', { 
        detail: { id } 
      }));
      
      localStorage.setItem("bookmarkedIdeas", JSON.stringify(updatedBookmarks));
      
      showNotification("🗑️ Bookmark removed", "info");
    }, 400);
  }, [bookmarks, showNotification]);

  // Toggle star
  const toggleStar = useCallback((id, e) => {
    if (e) e.stopPropagation();
    setBookmarks(prev => prev.map(bookmark =>
      bookmark.id === id 
        ? { ...bookmark, isStarred: !bookmark.isStarred }
        : bookmark
    ));
    const bookmark = bookmarks.find(b => b.id === id);
    showNotification(
      bookmark?.isStarred ? "⭐ Removed from favorites" : "⭐ Added to favorites",
      "info"
    );
  }, [bookmarks, showNotification]);

  // Add idea to bookmarks
  const addToBookmarks = useCallback((idea) => {
    const newBookmark = {
      id: idea.id,
      title: idea.title,
      description: idea.description,
      category: idea.category,
      date: idea.date,
      icon: idea.icon || "💡",
      tags: idea.tags || [],
      isStarred: false,
      views: idea.views || 0,
      author: idea.author || "Unknown",
      readTime: "5 min read",
      color: getRandomColor()
    };

    setBookmarks(prev => {
      if (prev.some(b => b.id === newBookmark.id)) {
        showNotification("📚 Already in bookmarks!", "info");
        return prev;
      }
      showNotification("✨ Added to bookmarks!", "success");
      return [newBookmark, ...prev];
    });

    // Save to localStorage
    const updatedBookmarks = [...bookmarks, newBookmark];
    localStorage.setItem("bookmarkedIdeas", JSON.stringify(updatedBookmarks));
    
    // Dispatch event
    window.dispatchEvent(new CustomEvent('bookmarkAdded', { 
      detail: newBookmark 
    }));
  }, [bookmarks]);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
    return `${Math.floor(diffDays / 365)}y ago`;
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      "AI & ML": "#8b5cf6",
      Productivity: "#10b981",
      "AI Tools": "#8b5cf6",
      Design: "#f59e0b",
      Finance: "#ef4444",
      Development: "#3b82f6",
      Healthcare: "#06b6d4",
      Sustainability: "#34d399",
      "Consumer Tech": "#fbbf24",
      Web3: "#ec4899",
      HealthTech: "#f87171",
      General: "#6b7280"
    };
    return colors[category] || "#6b7280";
  };

  // Get category gradient
  const getCategoryGradient = (category) => {
    const gradients = {
      "AI & ML": "linear-gradient(135deg, #6366f1, #8b5cf6)",
      Productivity: "linear-gradient(135deg, #10b981, #34d399)",
      "AI Tools": "linear-gradient(135deg, #8b5cf6, #a78bfa)",
      Design: "linear-gradient(135deg, #f59e0b, #fbbf24)",
      Finance: "linear-gradient(135deg, #ef4444, #f87171)",
      Development: "linear-gradient(135deg, #3b82f6, #60a5fa)",
      Healthcare: "linear-gradient(135deg, #06b6d4, #22d3ee)",
      Sustainability: "linear-gradient(135deg, #10b981, #34d399)",
      "Consumer Tech": "linear-gradient(135deg, #f59e0b, #fbbf24)",
      Web3: "linear-gradient(135deg, #ec4899, #f43f5e)",
      HealthTech: "linear-gradient(135deg, #ef4444, #f87171)",
      General: "linear-gradient(135deg, #6366f1, #ec4899)"
    };
    return gradients[category] || "linear-gradient(135deg, #6366f1, #ec4899)";
  };

  // Stats
  const stats = useMemo(() => ({
    total: bookmarks.length,
    starred: bookmarks.filter(b => b.isStarred).length,
    categories: new Set(bookmarks.map(b => b.category)).size,
    totalViews: bookmarks.reduce((sum, b) => sum + (b.views || 0), 0),
    recentCount: bookmarks.filter(b => new Date(b.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length
  }), [bookmarks]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        if (showBrowseModal) {
          setShowBrowseModal(false);
          setSelectedIdea(null);
        } else {
          setSearchTerm("");
          setSelectedBookmark(null);
          searchInputRef.current?.blur();
        }
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !showBrowseModal) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showBrowseModal]);

  // Close browse modal on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (browseModalRef.current && !browseModalRef.current.contains(e.target)) {
        setShowBrowseModal(false);
        setSelectedIdea(null);
      }
    };
    if (showBrowseModal) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showBrowseModal]);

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

  return (
    <div className={`bookmarks-app ${isNavigating ? 'navigating' : ''}`}>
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

      {/* Loading Overlay for Navigation */}
      {isNavigating && (
        <div className="navigation-overlay">
          <div className="navigation-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <p>🚀 Exploring ideas...</p>
          </div>
        </div>
      )}

      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="bookmarks-main" ref={containerRef}>
        {/* Hero Header */}
        <div className="hero-header">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">📚</span>
              <span>Collections</span>
            </div>
            <h1 className="hero-title">
              <span className="title-gradient">Bookmarks</span>
              <span className="title-count">{stats.total}</span>
            </h1>
            <p className="hero-subtitle">Your curated collection of amazing ideas</p>
            
            {bookmarks.length > 0 && (
              <div className="hero-quick-stats">
                <div className="quick-stat">
                  <span className="quick-stat-icon">⭐</span>
                  <span>{stats.starred} favorites</span>
                </div>
                <div className="quick-stat">
                  <span className="quick-stat-icon">📁</span>
                  <span>{stats.categories} categories</span>
                </div>
                <div className="quick-stat">
                  <span className="quick-stat-icon">👁️</span>
                  <span>{stats.totalViews.toLocaleString()} views</span>
                </div>
              </div>
            )}
          </div>
          <div className="hero-actions">
            <button 
              className="hero-btn primary explore-btn"
              onClick={() => navigateWithAnimation('/home')}
            >
              <span className="btn-icon">🔍</span>
              <span className="btn-text">Explore Ideas</span>
              <span className="btn-ripple"></span>
            </button>
            <button 
              className="hero-btn secondary browse-btn"
              onClick={() => setShowBrowseModal(true)}
            >
              <span className="btn-icon">🔥</span>
              <span className="btn-text">Browse Ideas</span>
              <span className="btn-ripple"></span>
            </button>
          </div>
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
            {stats.recentCount > 0 && (
              <div className="stat-trend up">
                <span>↑</span> {stats.recentCount} new
              </div>
            )}
          </div>
          
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <span className="stat-icon">⭐</span>
            </div>
            <div className="stat-info">
              <h3 className="stat-number">{stats.starred}</h3>
              <p className="stat-label">Favorites</p>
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
                <div className="title-decoration">
                  <span className="decoration-line"></span>
                  <span className="decoration-dot"></span>
                </div>
                <div>
                  <h2 className="glow-text">
                    Your Collection
                  </h2>
                  <p className="subtitle">
                    {filteredAndSortedBookmarks.length} bookmarks {searchTerm && `matching "${searchTerm}"`}
                  </p>
                </div>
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
                  placeholder="Search bookmarks... (Press '/' to focus)"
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
                  <option value="date">📅 Date</option>
                  <option value="title">📝 Title</option>
                  <option value="views">👁️ Views</option>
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
              <h3>{searchTerm || bookmarks.length === 0 ? "No bookmarks yet" : "No results found"}</h3>
              <p>
                {bookmarks.length === 0 
                  ? "Start saving your favorite ideas! Browse ideas and click the bookmark icon to save them here." 
                  : "Try adjusting your search or filter criteria"}
              </p>
              <div className="empty-actions">
                <button 
                  className="reset-btn primary-btn"
                  onClick={() => {
                    if (bookmarks.length === 0) {
                      setShowBrowseModal(true);
                    } else {
                      setSearchTerm("");
                      setSelectedCategory("All");
                      setSortBy("date");
                      setSortOrder("desc");
                    }
                  }}
                >
                  {bookmarks.length === 0 ? (
                    <>
                      <span>📖</span> Browse Ideas
                    </>
                  ) : (
                    <>
                      <span>🔄</span> Clear Filters
                    </>
                  )}
                </button>
                {bookmarks.length === 0 && (
                  <button 
                    className="reset-btn secondary-btn"
                    onClick={() => navigateWithAnimation('/trending')}
                  >
                    <span>🔥</span> Trending Ideas
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="results-info">
                <div className="results-count">
                  <span className="count-number">{filteredAndSortedBookmarks.length}</span>
                  <span className="count-text">items</span>
                </div>
                <div className="results-actions">
                  <button 
                    className="export-btn"
                    onClick={() => {
                      const data = JSON.stringify(filteredAndSortedBookmarks, null, 2);
                      const blob = new Blob([data], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `bookmarks-${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                      showNotification("📥 Bookmarks exported successfully!", "success");
                    }}
                  >
                    📥 Export
                  </button>
                </div>
              </div>
              
              <div className={`bookmarks-${viewMode}`}>
                {filteredAndSortedBookmarks.map((bookmark, index) => (
                  <div 
                    key={bookmark.id} 
                    className={`bookmark-card ${viewMode}-view ${animateRemove === bookmark.id ? 'removing' : ''}`}
                    style={{ 
                      animationDelay: `${index * 0.05}s`,
                      '--card-color': bookmark.color || getCategoryColor(bookmark.category)
                    }}
                    onMouseEnter={() => setHoveredCard(bookmark.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => setSelectedBookmark(bookmark)}
                  >
                    <div className="card-glow"></div>
                    <div className="card-shine"></div>
                    
                    <div className="card-header">
                      <div className="bookmark-icon" style={{ background: getCategoryGradient(bookmark.category) }}>
                        {bookmark.icon || "💡"}
                        <div className="icon-ring"></div>
                      </div>
                      <div className="header-actions">
                        <button 
                          className={`star-btn ${bookmark.isStarred ? 'starred' : ''}`}
                          onClick={(e) => toggleStar(bookmark.id, e)}
                          aria-label={bookmark.isStarred ? "Remove star" : "Add star"}
                        >
                          {bookmark.isStarred ? "★" : "☆"}
                        </button>
                      </div>
                    </div>

                    <div className="bookmark-content">
                      <div className="content-header">
                        <h3>{bookmark.title}</h3>
                        <span 
                          className="category-badge"
                          style={{ 
                            background: `${getCategoryColor(bookmark.category)}20`, 
                            color: getCategoryColor(bookmark.category) 
                          }}
                        >
                          {bookmark.category}
                        </span>
                      </div>
                      
                      <p className="bookmark-description">
                        {bookmark.description.length > 120 
                          ? `${bookmark.description.substring(0, 120)}...` 
                          : bookmark.description}
                      </p>
                      
                      <div className="author-info">
                        <span className="author-avatar">
                          {bookmark.author.charAt(0).toUpperCase()}
                        </span>
                        <span className="author-name">{bookmark.author}</span>
                        <span className="read-time">• {bookmark.readTime || "3 min read"}</span>
                      </div>
                      
                      {bookmark.tags && bookmark.tags.length > 0 && (
                        <div className="tags-section">
                          {bookmark.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="tag" onClick={(e) => {
                              e.stopPropagation();
                              setSearchTerm(tag);
                            }}>
                              #{tag}
                            </span>
                          ))}
                          {bookmark.tags.length > 3 && (
                            <span className="tag more-tag">+{bookmark.tags.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="bookmark-meta">
                      <div className="meta-left">
                        <div className="meta-item">
                          <span className="meta-icon">📅</span>
                          <span>{formatDate(bookmark.date)}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-icon">👁️</span>
                          <span>{bookmark.views || 0}</span>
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

                    <div className="card-hover-effect"></div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bookmarks-footer">
          <p>💡 {bookmarks.length} ideas saved • {stats.starred} favorites • {stats.categories} categories</p>
        </div>
      </div>

      {/* Bookmark Detail Modal */}
      {selectedBookmark && (
        <div className="modal-overlay">
          <div className="bookmark-modal" ref={modalRef}>
            <button className="modal-close" onClick={() => setSelectedBookmark(null)}>✕</button>
            
            <div className="modal-header">
              <div className="modal-icon" style={{ background: getCategoryGradient(selectedBookmark.category) }}>
                {selectedBookmark.icon || "💡"}
              </div>
              <div className="modal-title-section">
                <h2>{selectedBookmark.title}</h2>
                <div className="modal-meta">
                  <span className="modal-category" style={{ 
                    background: `${getCategoryColor(selectedBookmark.category)}20`, 
                    color: getCategoryColor(selectedBookmark.category) 
                  }}>
                    {selectedBookmark.category}
                  </span>
                  <span>📅 {formatDate(selectedBookmark.date)}</span>
                  <span>👁️ {selectedBookmark.views || 0} views</span>
                </div>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-author">
                <span className="author-label">Author:</span>
                <span className="author-name">{selectedBookmark.author}</span>
                <span className="read-time">{selectedBookmark.readTime || "3 min read"}</span>
              </div>
              
              <p className="modal-description">{selectedBookmark.description}</p>
              
              {selectedBookmark.tags && selectedBookmark.tags.length > 0 && (
                <div className="modal-tags">
                  <strong>Tags:</strong>
                  <div className="tags-list">
                    {selectedBookmark.tags.map(tag => (
                      <span key={tag} className="modal-tag">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}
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
                  navigator.clipboard.writeText(`Check out: ${selectedBookmark.title}\n${selectedBookmark.description}`);
                  showNotification("📋 Copied to clipboard!", "success");
                  setSelectedBookmark(null);
                }}
              >
                📤 Share
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Browse Ideas Modal */}
      {showBrowseModal && (
        <div className="browse-modal-overlay">
          <div className="browse-modal" ref={browseModalRef}>
            <div className="browse-modal-header">
              <div className="browse-modal-title">
                <span className="browse-modal-icon">🔥</span>
                <h2>Browse Ideas</h2>
                <span className="browse-modal-count">{filteredBrowseIdeas.length} ideas</span>
              </div>
              <button 
                className="browse-modal-close"
                onClick={() => {
                  setShowBrowseModal(false);
                  setSelectedIdea(null);
                }}
              >
                ✕
              </button>
            </div>

            <div className="browse-modal-controls">
              <div className="browse-search-wrapper">
                <span className="browse-search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search ideas..."
                  value={browseSearch}
                  onChange={(e) => setBrowseSearch(e.target.value)}
                  className="browse-search-input"
                />
                {browseSearch && (
                  <button 
                    className="browse-clear-search"
                    onClick={() => setBrowseSearch("")}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="browse-filters">
                <select 
                  className="browse-filter-select"
                  value={browseCategory}
                  onChange={(e) => setBrowseCategory(e.target.value)}
                >
                  {browseCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select 
                  className="browse-filter-select"
                  value={browseSort}
                  onChange={(e) => setBrowseSort(e.target.value)}
                >
                  <option value="newest">🆕 Newest</option>
                  <option value="popular">❤️ Popular</option>
                  <option value="views">👁️ Most Viewed</option>
                </select>
              </div>
            </div>

            <div className="browse-ideas-grid">
              {filteredBrowseIdeas.map((idea) => (
                <div 
                  key={idea.id} 
                  className="browse-idea-card"
                  onClick={() => setSelectedIdea(idea)}
                >
                  <div className="browse-idea-header">
                    <div className="browse-idea-icon" style={{ background: getCategoryGradient(idea.category) }}>
                      {idea.icon}
                    </div>
                    <span className="browse-idea-category" style={{ 
                      background: `${getCategoryColor(idea.category)}20`, 
                      color: getCategoryColor(idea.category) 
                    }}>
                      {idea.category}
                    </span>
                  </div>
                  
                  <h3 className="browse-idea-title">{idea.title}</h3>
                  <p className="browse-idea-description">
                    {idea.description.length > 100 
                      ? `${idea.description.substring(0, 100)}...` 
                      : idea.description}
                  </p>
                  
                  <div className="browse-idea-tags">
                    {idea.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="browse-idea-tag">#{tag}</span>
                    ))}
                  </div>
                  
                  <div className="browse-idea-footer">
                    <div className="browse-idea-author">
                      <span className="browse-idea-author-icon">👤</span>
                      <span>{idea.author}</span>
                    </div>
                    <div className="browse-idea-stats">
                      <span>❤️ {idea.likes}</span>
                      <span>👁️ {idea.views}</span>
                    </div>
                  </div>

                  <button 
                    className="browse-add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBookmarks(idea);
                    }}
                  >
                    ➕ Add to Bookmarks
                  </button>
                </div>
              ))}

              {filteredBrowseIdeas.length === 0 && (
                <div className="browse-empty">
                  <span className="browse-empty-icon">🔍</span>
                  <h3>No ideas found</h3>
                  <p>Try adjusting your search or filters</p>
                </div>
              )}
            </div>

            <div className="browse-modal-footer">
              <p>💡 Discover amazing ideas and save them to your collection</p>
            </div>
          </div>
        </div>
      )}

      {/* Idea Detail Modal */}
      {selectedIdea && (
        <div className="idea-detail-overlay">
          <div className="idea-detail-modal">
            <button 
              className="idea-detail-close"
              onClick={() => setSelectedIdea(null)}
            >
              ✕
            </button>
            
            <div className="idea-detail-header">
              <div className="idea-detail-icon" style={{ background: getCategoryGradient(selectedIdea.category) }}>
                {selectedIdea.icon}
              </div>
              <div className="idea-detail-title-section">
                <h2>{selectedIdea.title}</h2>
                <div className="idea-detail-meta">
                  <span className="idea-detail-category" style={{ 
                    background: `${getCategoryColor(selectedIdea.category)}20`, 
                    color: getCategoryColor(selectedIdea.category) 
                  }}>
                    {selectedIdea.category}
                  </span>
                  <span>📅 {formatDate(selectedIdea.date)}</span>
                  <span>👤 {selectedIdea.author}</span>
                </div>
              </div>
            </div>

            <div className="idea-detail-content">
              <p className="idea-detail-description">{selectedIdea.description}</p>
              
              <div className="idea-detail-tags">
                <strong>Tags:</strong>
                <div className="idea-detail-tags-list">
                  {selectedIdea.tags.map(tag => (
                    <span key={tag} className="idea-detail-tag">#{tag}</span>
                  ))}
                </div>
              </div>

              <div className="idea-detail-stats">
                <div className="idea-detail-stat">
                  <span className="stat-icon">❤️</span>
                  <span>{selectedIdea.likes} likes</span>
                </div>
                <div className="idea-detail-stat">
                  <span className="stat-icon">👁️</span>
                  <span>{selectedIdea.views} views</span>
                </div>
              </div>

              <button 
                className="idea-detail-add-btn"
                onClick={() => {
                  addToBookmarks(selectedIdea);
                  setSelectedIdea(null);
                  setShowBrowseModal(false);
                }}
              >
                ➕ Add to Bookmarks
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;