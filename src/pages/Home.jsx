// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [ideaText, setIdeaText] = useState("");
  const [showToast, setShowToast] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const dropdownRef = useRef(null);
  const textareaRef = useRef(null);

  const showNotification = (message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    const isDark = savedTheme === "dark";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.classList.toggle("light", !isDark);
  }, []);

  // Theme Toggle Handler
  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleValidateIdea = async () => {
    if (ideaText.trim().length < 15) {
      showNotification("❌ Please describe your idea in at least 15 characters.", "error");
      return;
    }

    setIsValidating(true);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1800));

    const result = {
      score: Math.floor(Math.random() * 28) + 72,
      title: "AI Viability Analysis",
      summary: "Your idea shows strong market potential with excellent scalability.",
      strengths: ["Innovative approach", "Clear problem-solution fit", "Scalable business model", "Strong target audience"],
      weaknesses: ["Moderate competition", "Initial marketing investment needed"],
      recommendation: "Highly recommended to move forward with MVP development."
    };

    setAnalysisResult(result);
    setShowResult(true);
    setIsValidating(false);
    showNotification("🎉 AI Analysis Complete! Your idea looks promising.", "success");
    setIdeaText("");
  };

  const handleLogout = () => {
    logout();
    showNotification("✅ Logged out successfully!", "success");
    setTimeout(() => navigate("/signin"), 800);
  };

  const navItems = [
    { label: "Home", path: "/home", icon: "🏠" },
    { label: "Dashboard", path: "/dashboard", icon: "📊" },
    { label: "My Ideas", path: "/myideas", icon: "💡" },
    { label: "Trending", path: "/trending", icon: "🔥" },
    { label: "Bookmarks", path: "/bookmark", icon: "🔖" },
    { label: "Social Hub", path: "/socialhub", icon: "🌐" },
  ];

  return (
    <div className="home">
      {showToast && (
        <div className={`toast toast-${showToast.type}`}>
          {showToast.message}
        </div>
      )}

      <nav className="top-navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigate("/home")}>
            <span className="logo-icon">🚀</span>
            <span className="logo-text">IdeaVault</span>
          </div>

          <div className="nav-menu">
            {navItems.map((item) => (
              <div
                key={item.path}
                className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="nav-right">
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <span className={`theme-icon ${darkMode ? "sun" : "moon"}`}>
                {darkMode ? "☀️" : "🌙"}
              </span>
            </button>

            {/* Profile Dropdown */}
            <div className="profile-container" ref={dropdownRef}>
              <button 
                className="profile-btn" 
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <div className="avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || "P"}
                </div>
              </button>

              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <div className="profile-header">
                    <div className="avatar-big">
                      {user?.name?.charAt(0)?.toUpperCase() || "P"}
                    </div>
                    <div className="user-info">
                      <h4>{user?.name || "Prasanna"}</h4>
                      <p>{user?.email || "prasanna@gmail.com"}</p>
                    </div>
                  </div>
                  <div className="dropdown-item" onClick={() => { navigate("/profile"); setShowProfileDropdown(false); }}>
                    👤 My Profile
                  </div>
                  <div className="dropdown-item" onClick={() => { navigate("/settings"); setShowProfileDropdown(false); }}>
                    ⚙️ Settings
                  </div>
                  <div className="dropdown-item logout" onClick={handleLogout}>
                    Sign Out
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Background */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1 className="hero-title">
            Know if your idea will <span className="highlight">fly</span><br />
            before you build.
          </h1>
          <p className="hero-subtitle">
            Paste your idea. Get a Viability Score in 60 seconds.<br />
            Stop burning runway on the wrong thing.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-primary" 
              onClick={() => document.getElementById("validate").scrollIntoView({ behavior: "smooth" })}
            >
              Validate my idea free →
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => document.getElementById("how").scrollIntoView({ behavior: "smooth" })}
            >
              See how it works
            </button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <h3>47</h3>
          <p>Dimensions Analyzed</p>
        </div>
        <div className="stat-item">
          <h3>60s</h3>
          <p>Instant Results</p>
        </div>
        <div className="stat-item">
          <h3>$0</h3>
          <p>No Credit Card Required</p>
        </div>
      </div>

      {/* Idea Validation Section */}
      <section id="validate" className="validate-section">
        <div className="container">
          <h2 className="section-title">Test Your Idea Now</h2>
          <div className="idea-box">
            <textarea
              ref={textareaRef}
              placeholder="Describe your startup idea in detail... (The more context you give, the better the analysis)"
              value={ideaText}
              onChange={(e) => setIdeaText(e.target.value)}
            />
            <button 
              className="validate-btn" 
              onClick={handleValidateIdea}
              disabled={ideaText.trim().length < 15 || isValidating}
            >
              {isValidating ? (
                <>Analyzing with AI <span className="loading-dots">...</span></>
              ) : (
                "Get AI Validation"
              )}
            </button>
          </div>
        </div>
      </section>

      {/* AI Result Section */}
      {showResult && analysisResult && (
        <section className="result-section">
          <div className="result-container">
            <div className="result-header">
              <h2>🎯 AI Analysis Result</h2>
              <button className="close-btn" onClick={() => setShowResult(false)}>✕</button>
            </div>

            <div className="score-circle">
              <div className="score-inner">
                <span className="score">{analysisResult.score}</span>
                <span className="score-label">Viability</span>
              </div>
            </div>

            <h3>{analysisResult.title}</h3>
            <p className="summary">{analysisResult.summary}</p>

            <div className="analysis-grid">
              <div className="analysis-card strengths">
                <h4>✅ Strengths</h4>
                <ul>
                  {analysisResult.strengths.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="analysis-card weaknesses">
                <h4>⚠️ Areas to Improve</h4>
                <ul>
                  {analysisResult.weaknesses.map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="recommendation">
              <strong>Recommendation:</strong> {analysisResult.recommendation}
            </p>

            <button className="btn-primary" onClick={() => setShowResult(false)}>
              Analyze Another Idea
            </button>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section id="how" className="how-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="how-grid">
            {[
              { num: "01", title: "Describe Your Idea", desc: "Write your startup idea in detail. More context = better analysis." },
              { num: "02", title: "AI Deep Analysis", desc: "Our AI evaluates your idea across 47+ dimensions including market fit, competition, scalability, and more." },
              { num: "03", title: "Get Results Instantly", desc: "Receive a detailed viability score, strengths, weaknesses, and clear recommendations." }
            ].map((step, index) => (
              <div key={index} className="how-card">
                <div className="number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;