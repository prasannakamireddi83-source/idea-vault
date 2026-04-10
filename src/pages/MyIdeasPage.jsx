import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./MyIdea.css";

const MyIdeasPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [showToast, setShowToast] = useState(null);
  const [expandedIdea, setExpandedIdea] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [animateCard, setAnimateCard] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const sidebarRef = useRef(null);

  const [ideas, setIdeas] = useState([
    {
      id: 1,
      title: "AI Resume Analyzer",
      desc: "Intelligent resume scanner with ATS scoring, keyword optimization, and personalized improvement suggestions. Get instant feedback on your resume's chances of passing automated screening systems.",
      category: "AI & ML",
      status: "Launched",
      likes: 124,
      comments: [],
      shares: 12,
      date: "2026-03-28",
      tags: ["AI", "Career", "SaaS"],
      progress: 100,
      views: 1240,
      author: "Prasanna Kamireddi",
      resharedBy: []
    },
    {
      id: 2,
      title: "Food Waste Reduction Platform",
      desc: "Real-time platform connecting restaurants with NGOs to redistribute surplus food. Help reduce food waste while feeding those in need.",
      category: "Sustainability",
      status: "In Progress",
      likes: 89,
      comments: [],
      shares: 8,
      date: "2026-04-01",
      tags: ["Social Impact", "Mobile"],
      progress: 65,
      views: 890,
      author: "Prasanna Kamireddi",
      resharedBy: []
    },
    {
      id: 3,
      title: "Smart Fridge Inventory AI",
      desc: "AI-powered fridge camera that tracks expiry dates and suggests recipes. Never waste food again with smart inventory management.",
      category: "Consumer Tech",
      status: "Draft",
      likes: 67,
      comments: [],
      shares: 4,
      date: "2026-04-05",
      tags: ["IoT", "AI", "FoodTech"],
      progress: 30,
      views: 456,
      author: "Prasanna Kamireddi",
      resharedBy: []
    },
    {
      id: 4,
      title: "Decentralized Freelance Marketplace",
      desc: "Blockchain-based platform with smart contracts for instant payments. No more payment delays or disputes.",
      category: "Web3",
      status: "Launched",
      likes: 203,
      comments: [],
      shares: 28,
      date: "2026-02-15",
      tags: ["Blockchain", "Freelance"],
      progress: 100,
      views: 3420,
      author: "Prasanna Kamireddi",
      resharedBy: []
    },
    {
      id: 5,
      title: "Mental Health Journal with AI Insights",
      desc: "Private journaling app that detects patterns and gives wellness suggestions. Your mental health companion.",
      category: "HealthTech",
      status: "In Progress",
      likes: 156,
      comments: [],
      shares: 19,
      date: "2026-03-10",
      tags: ["Mental Health", "AI"],
      progress: 75,
      views: 2100,
      author: "Prasanna Kamireddi",
      resharedBy: []
    }
  ]);

  const [newIdea, setNewIdea] = useState({
    title: "",
    desc: "",
    category: "AI & ML",
    tags: []
  });

  const [tagInput, setTagInput] = useState("");

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebarOpen]);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  }, []);

  // Load ideas from localStorage and listen for new ideas
  useEffect(() => {
    const loadIdeas = () => {
      const storedIdeas = localStorage.getItem("userIdeas");
      if (storedIdeas) {
        const parsedIdeas = JSON.parse(storedIdeas);
        const formattedIdeas = parsedIdeas.map(idea => ({
          id: idea.id,
          title: idea.title,
          desc: idea.description || idea.desc,
          category: idea.category,
          status: idea.status || "Draft",
          likes: idea.likes || 0,
          comments: idea.comments || [],
          shares: idea.shares || 0,
          date: idea.createdAt ? idea.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
          tags: idea.tags || ["New"],
          progress: idea.progress || 10,
          views: idea.views || 0,
          author: idea.author || "Prasanna Kamireddi",
          resharedBy: idea.resharedBy || []
        }));

        const existingIds = new Set(ideas.map(i => i.id));
        const newIdeas = formattedIdeas.filter(idea => !existingIds.has(idea.id));

        if (newIdeas.length > 0) {
          setIdeas(prev => [...newIdeas, ...prev]);
          showNotification(`${newIdeas.length} new idea(s) loaded!`, "success");
        }
      }
    };

    loadIdeas();

    const handleNewIdea = (event) => {
      const newIdeaData = event.detail;
      if (newIdeaData) {
        const formattedIdea = {
          id: newIdeaData.id,
          title: newIdeaData.title,
          desc: newIdeaData.description || newIdeaData.desc,
          category: newIdeaData.category,
          status: newIdeaData.status || "Draft",
          likes: 0,
          comments: [],
          shares: 0,
          date: new Date().toISOString().split('T')[0],
          tags: newIdeaData.tags || ["New"],
          progress: 10,
          views: 0,
          author: newIdeaData.author || "Prasanna Kamireddi",
          resharedBy: []
        };

        setIdeas(prev => {
          if (prev.some(idea => idea.id === formattedIdea.id)) return prev;
          return [formattedIdea, ...prev];
        });

        showNotification("New idea added successfully! 🚀", "success");
      }
    };

    window.addEventListener('ideaPosted', handleNewIdea);
    return () => window.removeEventListener('ideaPosted', handleNewIdea);
  }, [showNotification]);

  // Categories for filtering
  const categories = useMemo(() => {
    return ["All", ...new Set(ideas.map(idea => idea.category))];
  }, [ideas]);

  // Add New Idea
  const addIdea = useCallback(() => {
    if (!newIdea.title.trim() || !newIdea.desc.trim()) {
      showNotification("Please fill in all fields", "error");
      return;
    }

    const idea = {
      id: Date.now(),
      title: newIdea.title,
      desc: newIdea.desc,
      category: newIdea.category,
      status: "Draft",
      likes: 0,
      comments: [],
      shares: 0,
      date: new Date().toISOString().split("T")[0],
      tags: newIdea.tags.length > 0 ? newIdea.tags : ["New"],
      progress: 10,
      views: 0,
      author: "Prasanna Kamireddi",
      resharedBy: []
    };

    setIdeas([idea, ...ideas]);
    setNewIdea({ title: "", desc: "", category: "AI & ML", tags: [] });
    setTagInput("");
    setShowAddForm(false);
    showNotification("Idea added successfully! 🚀", "success");
  }, [newIdea, ideas, showNotification]);

  // Like function
  const likeIdea = useCallback((id) => {
    setIdeas(prevIdeas => 
      prevIdeas.map(idea =>
        idea.id === id ? { ...idea, likes: idea.likes + 1 } : idea
      )
    );
    showNotification("Liked! ❤️", "success");
  }, [showNotification]);

  // Comment function
  const addComment = useCallback((ideaId, commentText) => {
    if (!commentText || !commentText.trim()) {
      showNotification("Please enter a comment", "error");
      return;
    }

    const newComment = {
      id: Date.now(),
      text: commentText,
      author: "Current User",
      date: new Date().toISOString(),
      likes: 0
    };

    setIdeas(prevIdeas =>
      prevIdeas.map(idea =>
        idea.id === ideaId
          ? { ...idea, comments: [...(idea.comments || []), newComment] }
          : idea
      )
    );

    setCommentInputs(prev => ({ ...prev, [ideaId]: "" }));
    showNotification("Comment added! 💬", "success");
  }, [showNotification]);

  // Reshare function
  const reshareIdea = useCallback((id) => {
    setIdeas(prevIdeas =>
      prevIdeas.map(idea => {
        if (idea.id === id) {
          const hasReshared = idea.resharedBy?.includes("Current User");
          return {
            ...idea,
            shares: hasReshared ? idea.shares - 1 : idea.shares + 1,
            resharedBy: hasReshared
              ? idea.resharedBy.filter(user => user !== "Current User")
              : [...(idea.resharedBy || []), "Current User"]
          };
        }
        return idea;
      })
    );

    const idea = ideas.find(i => i.id === id);
    const hasReshared = idea?.resharedBy?.includes("Current User");
    showNotification(
      hasReshared ? "Removed reshare 🔄" : "Reshared! 🔄✨",
      "success"
    );
  }, [ideas, showNotification]);

  // Delete idea
  const deleteIdea = useCallback((id) => {
    setAnimateCard(id);
    setTimeout(() => {
      setIdeas(prevIdeas => prevIdeas.filter((idea) => idea.id !== id));
      setAnimateCard(null);
      showNotification("Idea deleted", "info");
    }, 300);
  }, [showNotification]);

  // Add tag
  const addTag = useCallback(() => {
    if (tagInput.trim() && !newIdea.tags.includes(tagInput.trim())) {
      setNewIdea(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput("");
    }
  }, [tagInput, newIdea.tags]);

  // Remove tag
  const removeTag = useCallback((tagToRemove) => {
    setNewIdea(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  }, []);

  // Toggle expand
  const toggleExpand = useCallback((id) => {
    setExpandedIdea(expandedIdea === id ? null : id);
  }, [expandedIdea]);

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

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case "Launched": return "#10b981";
      case "In Progress": return "#f59e0b";
      case "Draft": return "#64748b";
      default: return "#6366f1";
    }
  };

  // Get progress color
  const getProgressColor = (progress) => {
    if (progress >= 75) return "#10b981";
    if (progress >= 50) return "#f59e0b";
    return "#ef4444";
  };

  // Get category gradient
  const getCategoryGradient = (category) => {
    const gradients = {
      "AI & ML": "linear-gradient(135deg, #6366f1, #8b5cf6)",
      "Sustainability": "linear-gradient(135deg, #10b981, #34d399)",
      "Consumer Tech": "linear-gradient(135deg, #f59e0b, #fbbf24)",
      "Web3": "linear-gradient(135deg, #ec4899, #f43f5e)",
      "HealthTech": "linear-gradient(135deg, #ef4444, #f87171)",
      "Industry": "linear-gradient(135deg, #3b82f6, #60a5fa)",
      "Trading": "linear-gradient(135deg, #8b5cf6, #a78bfa)",
      "Data Science": "linear-gradient(135deg, #06b6d4, #22d3ee)"
    };
    return gradients[category] || "linear-gradient(135deg, #6366f1, #ec4899)";
  };

  // Filter and sort ideas
  const filteredIdeas = useMemo(() => {
    let result = [...ideas];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (idea) =>
          idea.title.toLowerCase().includes(term) ||
          idea.desc.toLowerCase().includes(term) ||
          idea.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    if (filterStatus !== "All") {
      result = result.filter((idea) => idea.status === filterStatus);
    }

    if (filterCategory !== "All") {
      result = result.filter((idea) => idea.category === filterCategory);
    }

    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "most-liked") {
      result.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === "most-views") {
      result.sort((a, b) => b.views - a.views);
    }

    return result;
  }, [ideas, searchTerm, filterStatus, filterCategory, sortBy]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSidebarOpen(false);
        setShowAddForm(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="ideas-page">
      {/* Toast Notification */}
      {showToast && (
        <div className={`toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

      {/* SIDEBAR */}
      <div ref={sidebarRef} className={`sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="sidebar-header">
          <div className="logo-animation">
            <h2>🚀 IdeaVault</h2>
          </div>
          <p className="tagline">Where Ideas Become Reality</p>
        </div>

        <ul className="nav-menu">
          <li onClick={() => { navigate("/home"); setSidebarOpen(false); }}>
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </li>
          <li onClick={() => { navigate("/trending"); setSidebarOpen(false); }}>
            <span className="nav-icon">📈</span>
            <span>Trending</span>
          </li>
          <li 
            className="active"
            onClick={() => { navigate("/myideas"); setSidebarOpen(false); }}
          >
            <span className="nav-icon">💡</span>
            <span>My Ideas</span>
          </li>
          <li onClick={() => { navigate("/bookmark"); setSidebarOpen(false); }}>
            <span className="nav-icon">🔖</span>
            <span>Bookmarks</span>
          </li>
          <li onClick={() => { navigate("/profile"); setSidebarOpen(false); }}>
            <span className="nav-icon">👤</span>
            <span>Profile</span>
          </li>
        </ul>

        <div className="sidebar-footer">
          <div className="footer-stats">
            <div className="stat">
              <span className="stat-value">{ideas.length}</span>
              <span className="stat-label">Ideas</span>
            </div>
            <div className="stat">
              <span className="stat-value">{ideas.reduce((sum, i) => sum + i.likes, 0)}</span>
              <span className="stat-label">Likes</span>
            </div>
          </div>
          <p>© 2026 IdeaVault</p>
        </div>
      </div>

      {/* OVERLAY */}
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      {/* MAIN CONTENT */}
      <div className="main">
        <div className="topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <span>☰</span>
          </button>
          <div className="topbar-title">
            <h1>My Ideas</h1>
            <p className="idea-count">{filteredIdeas.length} ideas</p>
          </div>
          <div className="topbar-actions">
            <button className="home-btn" onClick={() => navigate("/home")}>
              ← Home
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-card">
            <div className="stat-icon">💡</div>
            <div className="stat-info">
              <h3>{ideas.length}</h3>
              <p>Total Ideas</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">❤️</div>
            <div className="stat-info">
              <h3>{ideas.reduce((sum, i) => sum + i.likes, 0)}</h3>
              <p>Total Likes</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-info">
              <h3>{ideas.filter(i => i.status === "Launched").length}</h3>
              <p>Launched</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔄</div>
            <div className="stat-info">
              <h3>{ideas.reduce((sum, i) => sum + i.shares, 0)}</h3>
              <p>Total Shares</p>
            </div>
          </div>
        </div>

        {/* Add New Idea Button */}
        <div className="add-idea-trigger">
          <button 
            className={`floating-add-btn ${showAddForm ? 'active' : ''}`}
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <span className="btn-icon">+</span>
            <span>Share New Idea</span>
          </button>
        </div>

        {/* Add New Idea Form */}
        {showAddForm && (
          <div className="add-idea-card">
            <div className="card-header">
              <h3>
                <span className="header-icon">✨</span>
                Share Your Vision
              </h3>
              <button className="close-form" onClick={() => setShowAddForm(false)}>✕</button>
            </div>
            <div className="add-form">
              <div className="form-group">
                <label>Idea Title</label>
                <input
                  type="text"
                  placeholder="What's your brilliant idea?"
                  value={newIdea.title}
                  onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
                />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Describe your idea in detail..."
                  value={newIdea.desc}
                  onChange={(e) => setNewIdea({ ...newIdea, desc: e.target.value })}
                  rows={4}
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newIdea.category}
                    onChange={(e) => setNewIdea({ ...newIdea, category: e.target.value })}
                  >
                    <option value="AI & ML">AI & Machine Learning</option>
                    <option value="Sustainability">Sustainability</option>
                    <option value="HealthTech">HealthTech</option>
                    <option value="Web3">Web3</option>
                    <option value="Industry">Industry</option>
                    <option value="Trading">Trading</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Consumer Tech">Consumer Tech</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Tags</label>
                  <div className="tags-input">
                    <div className="tags-list">
                      {newIdea.tags.map(tag => (
                        <span key={tag} className="tag-input-item">
                          #{tag}
                          <button onClick={() => removeTag(tag)}>×</button>
                        </span>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Add tags..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    />
                  </div>
                </div>
              </div>
              
              <div className="form-actions">
                <button className="cancel-btn" onClick={() => setShowAddForm(false)}>
                  Cancel
                </button>
                <button className="add-btn" onClick={addIdea}>
                  Add to Vault →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filters Bar */}
        <div className="filters-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search your ideas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm("")}>
                ✕
              </button>
            )}
          </div>
          
          <div className="filter-group">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Draft">Draft</option>
              <option value="In Progress">In Progress</option>
              <option value="Launched">Launched</option>
            </select>
            
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="most-liked">Most Liked</option>
              <option value="most-views">Most Viewed</option>
            </select>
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

        {/* Ideas Grid/List */}
        <div className={`ideas-container ${viewMode}`}>
          {filteredIdeas.map((idea, index) => (
            <div 
              className={`idea-card ${expandedIdea === idea.id ? 'expanded' : ''} ${animateCard === idea.id ? 'removing' : ''}`}
              key={idea.id} 
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="card-header">
                <div className="status-section">
                  <span className="status-badge" style={{ background: getStatusColor(idea.status) }}>
                    {idea.status}
                  </span>
                  <span className="category-badge" style={{ background: getCategoryGradient(idea.category) }}>
                    {idea.category}
                  </span>
                </div>
                {/* REMOVED: like and delete buttons from top */}
              </div>

              <div className="idea-content" onClick={() => toggleExpand(idea.id)}>
                <h3>{idea.title}</h3>
                <p className="idea-desc">
                  {expandedIdea === idea.id ? idea.desc : `${idea.desc.substring(0, 100)}...`}
                </p>
              </div>

              {/* Comments Section */}
              <div className="comments-section">
                <div className="comments-header">
                  <span>💬 Comments ({idea.comments?.length || 0})</span>
                </div>
                
                {/* Display comments */}
                {idea.comments && idea.comments.length > 0 && (
                  <div className="comments-list">
                    {idea.comments.slice(-3).map(comment => (
                      <div key={comment.id} className="comment-item">
                        <strong>{comment.author}</strong>
                        <p>{comment.text}</p>
                        <small>{new Date(comment.date).toLocaleDateString()}</small>
                      </div>
                    ))}
                    {idea.comments.length > 3 && (
                      <button className="view-all-comments">
                        View all {idea.comments.length} comments
                      </button>
                    )}
                  </div>
                )}
                
                {/* Add comment input */}
                <div className="add-comment">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentInputs[idea.id] || ""}
                    onChange={(e) => setCommentInputs(prev => ({ ...prev, [idea.id]: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addComment(idea.id, commentInputs[idea.id]);
                      }
                    }}
                  />
                  <button onClick={() => addComment(idea.id, commentInputs[idea.id])}>
                    Post
                  </button>
                </div>
              </div>

              <div className="progress-section">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{idea.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${idea.progress}%`, background: getProgressColor(idea.progress) }}
                  />
                </div>
              </div>

              <div className="tags-section">
                {idea.tags.map((tag, i) => (
                  <span key={i} className="tag">#{tag}</span>
                ))}
              </div>

              <div className="idea-footer">
                <div className="stats">
                  <button 
                    className={`stat-btn ${idea.likes > 0 ? 'liked' : ''}`}
                    onClick={() => likeIdea(idea.id)}
                  >
                    <span className="stat-icon">❤️</span>
                    <span>{idea.likes}</span>
                  </button>
                  <button className="stat-btn">
                    <span className="stat-icon">💬</span>
                    <span>{idea.comments?.length || 0}</span>
                  </button>
                  <button 
                    className={`stat-btn ${idea.resharedBy?.includes("Current User") ? 'reshared' : ''}`}
                    onClick={() => reshareIdea(idea.id)}
                  >
                    <span className="stat-icon">🔄</span>
                    <span>{idea.shares}</span>
                  </button>
                  <button 
                    className="stat-btn delete-btn"
                    onClick={() => deleteIdea(idea.id)}
                  >
                    <span className="stat-icon">🗑️</span>
                    <span>Delete</span>
                  </button>
                  <div className="stat">
                    <span className="stat-icon">👁️</span>
                    <span>{idea.views}</span>
                  </div>
                </div>
                <div className="date">
                  📅 {formatDate(idea.date)}
                </div>
              </div>
            </div>
          ))}

          {filteredIdeas.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">💭</div>
              <h3>No ideas found</h3>
              <p>Try changing your search or filters</p>
              <button className="reset-btn" onClick={() => {
                setSearchTerm("");
                setFilterStatus("All");
                setFilterCategory("All");
              }}>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyIdeasPage;