// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [ideaText, setIdeaText] = useState("");
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showToast, setShowToast] = useState(null);

  const ideaRef = useRef(null);
  const howRef = useRef(null);
  const sidebarRef = useRef(null);
  const dropdownRef = useRef(null);

  // Show toast notification
  const showNotification = (message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  // Close dropdown and sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (sidebarOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  // Theme Logic
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const scrollToIdea = () => {
    ideaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const scrollToHow = () => {
    howRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleValidateIdea = () => {
    if (ideaText.trim().length < 15) {
      showNotification("❌ Please describe your idea in at least 15 characters.", "error");
      return;
    }
    showNotification("🎉 Idea submitted successfully for AI Validation!", "success");
    setIdeaText("");
    setIsTyping(false);
  };

  const handleLogout = () => {
    logout();
    showNotification("✅ Logged out successfully!", "success");
    setTimeout(() => navigate("/signin"), 1000);
  };

  // Menu items for sidebar
  const menuItems = [
    { path: "/home", icon: "🏠", label: "Home" },
    { path: "/trending", icon: "📈", label: "Trending" },
    { path: "/myideas", icon: "💡", label: "My Ideas" },
    { path: "/bookmark", icon: "🔖", label: "Bookmarks" },
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/socialhub", icon: "🌐", label: "Social Hub" },
    { path: "/profile", icon: "👤", label: "Profile" },
    { path: "/settings", icon: "⚙️", label: "Settings" },
  ];

  // Navigation items for navbar
  const navItems = [
    { path: "/trending", icon: "📈", label: "Trending" },
    { path: "/myideas", icon: "💡", label: "My Ideas" },
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/socialhub", icon: "🌐", label: "Social Hub" },
    { path: "/bookmark", icon: "🔖", label: "Bookmarks" },
  ];

  return (
    <div className="home">
      {/* Toast Notification */}
      {showToast && (
        <div className={`toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "error" ? "⚠" : "ℹ"}
          </span>
          <span>{showToast.message}</span>
          <button className="toast-close" onClick={() => setShowToast(null)}>×</button>
        </div>
      )}

      {/* Sidebar */}
      <div ref={sidebarRef} className={`sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="sidebar-header">
          <div className="logo-box">🚀</div>
          {sidebarOpen && <h2>IdeaVault</h2>}
        </div>

        <ul className="menu">
          {menuItems.map((item) => (
            <li
              key={item.path}
              className={location.pathname === item.path ? "active" : ""}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
              title={item.label}
            >
              <span className="menu-icon">{item.icon}</span>
              {sidebarOpen && <span className="menu-text">{item.label}</span>}
            </li>
          ))}
        </ul>

        {sidebarOpen && (
          <div className="sidebar-footer">
            <button className="post-btn" onClick={() => { navigate("/post"); setSidebarOpen(false); }}>
              ⚡ Post an Idea
            </button>
          </div>
        )}
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
          <h2>IdeaVault</h2>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => navigate(item.path)}
              title={item.label}
            >
              <span className="nav-link-icon">{item.icon}</span>
              <span className="nav-link-text">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="nav-center">
          <div className="search-box">
            <input type="text" placeholder="Search ideas..." />
            <span>🔍</span>
          </div>
        </div>

        <div className="nav-right">
          <button onClick={() => setDarkMode(!darkMode)} className="toggle" title="Toggle Theme">
            {darkMode ? "☀️" : "🌙"}
          </button>

          <div className="profile-container" ref={dropdownRef}>
            <button className="profile-btn" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
              <div className="avatar">{user?.name?.charAt(0) || "P"}</div>
            </button>

            {showProfileDropdown && (
              <div className="profile-dropdown">
                <div className="profile-header">
                  <div className="avatar-big">{user?.name?.charAt(0) || "P"}</div>
                  <div>
                    <h4>{user?.name || "Prasanna"}</h4>
                    <p>{user?.email || "prasanna@gmail.com"}</p>
                  </div>
                </div>

                <div className="dropdown-items">
                  <div onClick={() => { navigate("/profile"); setShowProfileDropdown(false); }}>👤 My Profile</div>
                  <div onClick={() => { navigate("/settings"); setShowProfileDropdown(false); }}>⚙️ Settings</div>
                  <div onClick={() => { navigate("/myideas"); setShowProfileDropdown(false); }}>💡 My Ideas</div>
                  <div onClick={() => { navigate("/bookmark"); setShowProfileDropdown(false); }}>🔖 Bookmarks</div>
                  <div onClick={() => { navigate("/dashboard"); setShowProfileDropdown(false); }}>📊 Dashboard</div>
                  <div onClick={() => { navigate("/socialhub"); setShowProfileDropdown(false); }}>🌐 Social Hub</div>
                </div>

                <div className="dropdown-footer">
                  <div className="logout" onClick={handleLogout}>Sign out</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              AI-POWERED VALIDATION
            </div>
            <h1 className="hero-title">
              Know if your <span className="gradient-text">idea will fly</span>
            </h1>
            <p className="hero-description">
              Get instant AI-powered validation for your startup ideas. Stop wasting time 
              on concepts that won't work. Start building what matters.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={scrollToIdea}>
                Validate My Idea
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button className="btn-secondary" onClick={scrollToHow}>
                How It Works
              </button>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Accuracy Rate</span>
              </div>
              <div className="hero-stat">
                <span className="stat-number">60s</span>
                <span className="stat-label">Quick Analysis</span>
              </div>
              <div className="hero-stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Ideas Validated</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-info">
                <h3>47+</h3>
                <p>Dimensions Analyzed</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-info">
                <h3>60s</h3>
                <p>Instant Results</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>Free</h3>
                <p>No Credit Card Required</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌍</div>
              <div className="stat-info">
                <h3>10K+</h3>
                <p>Happy Innovators</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-section" ref={howRef}>
          <div className="section-header">
            <span className="section-badge">Process</span>
            <h2>How It Works</h2>
            <p>Three simple steps to validate your idea</p>
          </div>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-card-number">01</div>
              <div className="how-card-icon">📝</div>
              <h3>Enter Your Idea</h3>
              <p>Describe your startup idea in detail. The more context, the better the analysis.</p>
            </div>
            <div className="how-card">
              <div className="how-card-number">02</div>
              <div className="how-card-icon">🤖</div>
              <h3>AI Analysis</h3>
              <p>Our AI evaluates your idea across 47+ dimensions including market fit and competition.</p>
            </div>
            <div className="how-card">
              <div className="how-card-number">03</div>
              <div className="how-card-icon">📊</div>
              <h3>Get Results</h3>
              <p>Receive a detailed viability score with actionable insights and recommendations.</p>
            </div>
          </div>
        </section>

        {/* What We Validate Section */}
        <section className="validate-section">
          <div className="section-header">
            <span className="section-badge">Metrics</span>
            <h2>What We Validate</h2>
            <p>Comprehensive analysis across key dimensions</p>
          </div>
          <div className="validate-grid">
            <div className="validate-card"><span className="validate-icon">💡</span><h4>Idea Strength</h4><p>Originality & Innovation</p></div>
            <div className="validate-card"><span className="validate-icon">📈</span><h4>Market Demand</h4><p>Target Market Size</p></div>
            <div className="validate-card"><span className="validate-icon">💰</span><h4>Monetization</h4><p>Revenue Potential</p></div>
            <div className="validate-card"><span className="validate-icon">⚔️</span><h4>Competition</h4><p>Market Competition</p></div>
            <div className="validate-card"><span className="validate-icon">👥</span><h4>Target Users</h4><p>User Persona Fit</p></div>
            <div className="validate-card"><span className="validate-icon">🚀</span><h4>Growth Potential</h4><p>Scalability</p></div>
          </div>
        </section>

        {/* Idea Input Section */}
        <section className="idea-section" ref={ideaRef}>
          <div className="idea-container">
            <div className="idea-content">
              <span className="idea-badge">Ready to Validate?</span>
              <h2>Test Your Idea Now</h2>
              <p>Get your viability score in under 60 seconds</p>
              <div className="idea-input-wrapper">
                <textarea
                  className={`idea-textarea ${isTyping ? 'typing' : ''}`}
                  placeholder="Describe your startup idea in detail..."
                  value={ideaText}
                  onChange={(e) => {
                    setIdeaText(e.target.value);
                    setIsTyping(e.target.value.length > 0);
                  }}
                  onFocus={() => setIsTyping(true)}
                />
                <button 
                  className="validate-submit-btn"
                  onClick={handleValidateIdea}
                  disabled={ideaText.trim().length < 15}
                >
                  <span>Get AI Validation</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                {ideaText.length > 0 && (
                  <div className="char-counter">
                    {ideaText.length}/2000 characters
                    {ideaText.length < 15 && ideaText.length > 0 && (
                      <span className="char-warning"> (Minimum 15 characters)</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-container">
            <h2>Ready to Build Something Great?</h2>
            <p>Join thousands of innovators who validated their ideas with us</p>
            <button className="cta-button" onClick={() => navigate("/post")}>
              Start Your Journey
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;