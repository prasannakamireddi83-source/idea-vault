import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import "./Trending.css";

const TrendingPage = () => {
  const navigate = useNavigate();

  const [activeComment, setActiveComment] = useState(null);
  const [commentInput, setCommentInput] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("trending");
  const [viewMode, setViewMode] = useState("grid");
  const [showToast, setShowToast] = useState(null);
  const [likedIdeas, setLikedIdeas] = useState({});
  const [bookmarkedIdeas, setBookmarkedIdeas] = useState({});
  const [shareTooltip, setShareTooltip] = useState(null);

  const [ideas, setIdeas] = useState([
    {
      id: 1,
      title: "AI Startup Validator",
      desc: "Validate your startup idea using AI before building. Get instant feedback on market viability, competition analysis, and revenue potential.",
      likes: 210,
      comments: [
        { id: 1, user: "Alex Morgan", text: "Great idea! This would save so much time and money.", time: "2 hours ago", avatar: "A" },
        { id: 2, user: "Sarah Chen", text: "Needs market research integration to be truly valuable.", time: "1 hour ago", avatar: "S" },
        { id: 3, user: "Marcus J", text: "Already building something similar! Let's collaborate.", time: "30 mins ago", avatar: "M" }
      ],
      tag: "🔥 Trending",
      category: "AI Tools",
      views: 15420,
      shares: 89,
      createdAt: "2024-01-15T10:30:00Z",
      author: {
        name: "Tech Innovator",
        avatar: "T",
        verified: true
      }
    },
    {
      id: 2,
      title: "Smart Budget Tracker",
      desc: "Track expenses and predict savings using machine learning. Get personalized financial advice and investment recommendations.",
      likes: 150,
      comments: [
        { id: 1, user: "Emily Watson", text: "Finally a budget app that actually works!", time: "3 hours ago", avatar: "E" }
      ],
      tag: "🚀 Fast Growing",
      category: "Fintech",
      views: 8920,
      shares: 45,
      createdAt: "2024-01-14T14:20:00Z",
      author: {
        name: "Finance Guru",
        avatar: "F",
        verified: false
      }
    },
    {
      id: 3,
      title: "Mental Health Companion App",
      desc: "AI-powered mental health support with 24/7 availability, mood tracking, and guided meditation sessions.",
      likes: 425,
      comments: [
        { id: 1, user: "Dr. Smith", text: "This could revolutionize mental health care!", time: "5 hours ago", avatar: "D" },
        { id: 2, user: "Jessica T", text: "Privacy and security are crucial here.", time: "2 hours ago", avatar: "J" },
        { id: 3, user: "David K", text: "Love the meditation feature!", time: "1 hour ago", avatar: "D" }
      ],
      tag: "💡 Rising Star",
      category: "Healthcare",
      views: 23450,
      shares: 167,
      createdAt: "2024-01-13T09:15:00Z",
      author: {
        name: "Wellness Tech",
        avatar: "W",
        verified: true
      }
    },
    {
      id: 4,
      title: "Virtual Interior Designer",
      desc: "Use AR to visualize furniture in your space before buying. Try different styles, colors, and layouts instantly.",
      likes: 312,
      comments: [],
      tag: "🎨 Creative",
      category: "AR/VR",
      views: 12450,
      shares: 78,
      createdAt: "2024-01-12T16:45:00Z",
      author: {
        name: "Design Studio",
        avatar: "D",
        verified: false
      }
    },
    {
      id: 5,
      title: "Remote Team Collaboration Hub",
      desc: "All-in-one platform for remote teams with AI meeting summaries, task automation, and workflow integration.",
      likes: 278,
      comments: [
        { id: 1, user: "Productivity Pro", text: "This would save teams so much time!", time: "4 hours ago", avatar: "P" }
      ],
      tag: "💼 Business",
      category: "Productivity",
      views: 18760,
      shares: 94,
      createdAt: "2024-01-11T11:30:00Z",
      author: {
        name: "Remote Work Co",
        avatar: "R",
        verified: true
      }
    },
    {
      id: 6,
      title: "Sustainable Fashion Marketplace",
      desc: "Platform connecting eco-friendly brands with conscious consumers. Carbon-neutral shipping and verified sustainability ratings.",
      likes: 198,
      comments: [
        { id: 1, user: "Eco Warrior", text: "Finally a sustainable fashion platform!", time: "6 hours ago", avatar: "E" },
        { id: 2, user: "Green Living", text: "Love the carbon-neutral initiative", time: "3 hours ago", avatar: "G" }
      ],
      tag: "🌱 Eco-Friendly",
      category: "Sustainability",
      views: 9870,
      shares: 56,
      createdAt: "2024-01-10T13:20:00Z",
      author: {
        name: "Eco Solutions",
        avatar: "E",
        verified: false
      }
    }
  ]);

  // Categories for filtering
  const categories = useMemo(() => {
    return ["All", ...new Set(ideas.map(idea => idea.category))];
  }, [ideas]);

  // Filter and sort ideas
  const filteredIdeas = useMemo(() => {
    let filtered = ideas.filter(idea => {
      const matchesSearch = searchTerm === "" ||
        idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || idea.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort ideas
    switch (sortBy) {
      case "trending":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case "latest":
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "most-viewed":
        filtered.sort((a, b) => b.views - a.views);
        break;
      case "most-commented":
        filtered.sort((a, b) => b.comments.length - a.comments.length);
        break;
      default:
        break;
    }
    
    return filtered;
  }, [ideas, searchTerm, selectedCategory, sortBy]);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Like idea with animation
  const likeIdea = useCallback((id) => {
    if (likedIdeas[id]) {
      showNotification("Removed like", "info");
      setIdeas(ideas.map(idea =>
        idea.id === id ? { ...idea, likes: idea.likes - 1 } : idea
      ));
      setLikedIdeas(prev => ({ ...prev, [id]: false }));
    } else {
      showNotification("Liked! ❤️", "success");
      setIdeas(ideas.map(idea =>
        idea.id === id ? { ...idea, likes: idea.likes + 1 } : idea
      ));
      setLikedIdeas(prev => ({ ...prev, [id]: true }));
    }
  }, [ideas, likedIdeas, showNotification]);

  // Bookmark idea
  const bookmarkIdea = useCallback((id) => {
    setBookmarkedIdeas(prev => {
      const isBookmarked = !prev[id];
      showNotification(
        isBookmarked ? "Added to bookmarks! 🔖" : "Removed from bookmarks",
        "success"
      );
      
      // Dispatch event for bookmarks page
      const idea = ideas.find(i => i.id === id);
      if (isBookmarked && idea) {
        window.dispatchEvent(new CustomEvent('bookmarkAdded', { 
          detail: {
            id: idea.id,
            title: idea.title,
            description: idea.desc,
            category: idea.category,
            date: idea.createdAt,
            icon: idea.tag.split(' ')[0] || "💡",
            tags: [idea.category],
            author: idea.author.name,
            views: idea.views,
            isStarred: false
          }
        }));
      } else {
        window.dispatchEvent(new CustomEvent('bookmarkRemoved', { 
          detail: { id } 
        }));
      }
      
      return { ...prev, [id]: isBookmarked };
    });
  }, [ideas, showNotification]);

  // Share idea
  const shareIdea = useCallback((id, title) => {
    navigator.clipboard.writeText(`Check out this amazing idea: ${title}`);
    showNotification("Link copied to clipboard! 📋", "info");
    setShareTooltip(id);
    setTimeout(() => setShareTooltip(null), 2000);
    setIdeas(ideas.map(idea =>
      idea.id === id ? { ...idea, shares: idea.shares + 1 } : idea
    ));
  }, [ideas, showNotification]);

  // Toggle comments section
  const toggleComments = useCallback((id) => {
    setActiveComment(activeComment === id ? null : id);
  }, [activeComment]);

  // Add comment
  const addComment = useCallback((id) => {
    if (!commentInput[id] || !commentInput[id].trim()) return;

    const newComment = {
      id: Date.now(),
      user: "You",
      text: commentInput[id],
      time: "Just now",
      avatar: "Y"
    };

    setIdeas(ideas.map(idea =>
      idea.id === id
        ? { ...idea, comments: [...idea.comments, newComment] }
        : idea
    ));

    setCommentInput({ ...commentInput, [id]: "" });
    showNotification("Comment added! 💬", "info");
  }, [ideas, commentInput, showNotification]);

  // Handle key press for comment input
  const handleKeyPress = useCallback((e, id) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addComment(id);
    }
  }, [addComment]);

  // Format numbers
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Get gradient based on category
  const getCategoryGradient = (category) => {
    const gradients = {
      "AI Tools": "linear-gradient(135deg, #6366f1, #8b5cf6)",
      "Fintech": "linear-gradient(135deg, #10b981, #34d399)",
      "Healthcare": "linear-gradient(135deg, #ef4444, #f87171)",
      "AR/VR": "linear-gradient(135deg, #f59e0b, #fbbf24)",
      "Productivity": "linear-gradient(135deg, #3b82f6, #60a5fa)",
      "Sustainability": "linear-gradient(135deg, #10b981, #6ee7b7)"
    };
    return gradients[category] || "linear-gradient(135deg, #6366f1, #ec4899)";
  };

  // Get tag color
  const getTagColor = (tag) => {
    if (tag.includes("🔥")) return "#ef4444";
    if (tag.includes("🚀")) return "#f59e0b";
    if (tag.includes("💡")) return "#10b981";
    if (tag.includes("🎨")) return "#8b5cf6";
    if (tag.includes("💼")) return "#3b82f6";
    if (tag.includes("🌱")) return "#10b981";
    return "#6366f1";
  };

  return (
    <div className="trending-page">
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
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Live Trends
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">Trending</span>
            <br />
            Startup Ideas
          </h1>
          <p className="hero-subtitle">
            Discover the most innovative ideas shaping the future
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">{ideas.length}</span>
              <span className="stat-label">Active Ideas</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{ideas.reduce((sum, i) => sum + i.likes, 0).toLocaleString()}</span>
              <span className="stat-label">Total Likes</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{ideas.reduce((sum, i) => sum + i.comments.length, 0)}</span>
              <span className="stat-label">Discussions</span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <div className="nav-bar">
        <div className="nav-container">
          <div className="nav-left">
            <button className="nav-btn" onClick={() => navigate("/home")}>
              <span>🏠</span>
              Home
            </button>
            <button className="nav-btn primary" onClick={() => navigate("/post")}>
              <span>✨</span>
              Share Idea
            </button>
          </div>
          
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search ideas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm("")}>
                ✕
              </button>
            )}
          </div>

          <div className="view-controls">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              ⊞
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* FILTERS BAR */}
      <div className="filters-bar">
        <div className="filters-container">
          <div className="categories-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`category-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                {category !== "All" && (
                  <span className="category-count">
                    {ideas.filter(i => i.category === category).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          
          <div className="sort-filter">
            <select 
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="trending">🔥 Most Liked</option>
              <option value="latest">🕒 Latest</option>
              <option value="most-viewed">👁️ Most Viewed</option>
              <option value="most-commented">💬 Most Discussed</option>
            </select>
          </div>
        </div>
      </div>

      {/* IDEAS GRID */}
      <div className={`ideas-container ${viewMode}`}>
        {filteredIdeas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No ideas found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button className="reset-btn" onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}>
              Clear filters
            </button>
          </div>
        ) : (
          filteredIdeas.map((idea, index) => (
            <div 
              key={idea.id} 
              className={`idea-card ${activeComment === idea.id ? 'expanded' : ''}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Card Header */}
              <div className="card-header">
                <div className="card-badge" style={{ background: getTagColor(idea.tag) }}>
                  {idea.tag}
                </div>
                <button 
                  className={`bookmark-btn ${bookmarkedIdeas[idea.id] ? 'active' : ''}`}
                  onClick={() => bookmarkIdea(idea.id)}
                >
                  {bookmarkedIdeas[idea.id] ? '★' : '☆'}
                </button>
              </div>

              {/* Author Info */}
              <div className="author-info">
                <div className="author-avatar" style={{ background: getCategoryGradient(idea.category) }}>
                  {idea.author.avatar}
                </div>
                <div className="author-details">
                  <div className="author-name">
                    {idea.author.name}
                    {idea.author.verified && <span className="verified-badge">✓</span>}
                  </div>
                  <div className="idea-date">
                    {new Date(idea.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Idea Content */}
              <div className="idea-content">
                <h2>{idea.title}</h2>
                <p>{idea.desc}</p>
                <div className="category-tag" style={{ background: getCategoryGradient(idea.category) }}>
                  {idea.category}
                </div>
              </div>

              {/* Stats */}
              <div className="idea-stats">
                <div className="stat">
                  <span className="stat-icon">❤️</span>
                  <span>{formatNumber(idea.likes)}</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">💬</span>
                  <span>{idea.comments.length}</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">👁️</span>
                  <span>{formatNumber(idea.views)}</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">🔄</span>
                  <span>{idea.shares}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button 
                  className={`action-btn like-btn ${likedIdeas[idea.id] ? 'active' : ''}`}
                  onClick={() => likeIdea(idea.id)}
                >
                  <span className="btn-icon">❤️</span>
                  <span>{likedIdeas[idea.id] ? 'Liked' : 'Like'}</span>
                </button>
                <button 
                  className="action-btn comment-btn"
                  onClick={() => toggleComments(idea.id)}
                >
                  <span className="btn-icon">💬</span>
                  <span>Comment</span>
                </button>
                <button 
                  className="action-btn share-btn"
                  onClick={() => shareIdea(idea.id, idea.title)}
                  data-tooltip={shareTooltip === idea.id ? "Copied!" : ""}
                >
                  <span className="btn-icon">🔄</span>
                  <span>Share</span>
                </button>
              </div>

              {/* Comments Section */}
              {activeComment === idea.id && (
                <div className="comments-section">
                  <div className="comments-header">
                    <h4>💬 Comments ({idea.comments.length})</h4>
                  </div>
                  
                  <div className="comments-list">
                    {idea.comments.length === 0 ? (
                      <div className="no-comments">
                        <span>💭</span>
                        <p>No comments yet. Be the first to share your thoughts!</p>
                      </div>
                    ) : (
                      idea.comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                          <div className="comment-avatar" style={{ background: getCategoryGradient(idea.category) }}>
                            {comment.avatar}
                          </div>
                          <div className="comment-content">
                            <div className="comment-header">
                              <span className="comment-author">{comment.user}</span>
                              <span className="comment-time">{comment.time}</span>
                            </div>
                            <p className="comment-text">{comment.text}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="comment-input-wrapper">
                    <div className="input-avatar">👤</div>
                    <textarea
                      placeholder="Write a comment... (Press Enter to post)"
                      value={commentInput[idea.id] || ""}
                      onChange={(e) => setCommentInput({ ...commentInput, [idea.id]: e.target.value })}
                      onKeyPress={(e) => handleKeyPress(e, idea.id)}
                      rows="2"
                    />
                    <button 
                      className="post-comment-btn"
                      onClick={() => addComment(idea.id)}
                      disabled={!commentInput[idea.id]?.trim()}
                    >
                      Post →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <footer className="trending-footer">
        <div className="footer-content">
          <p>© 2024 Innovation Hub. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TrendingPage;