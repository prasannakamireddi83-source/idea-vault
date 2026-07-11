// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./NavBar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [showToast, setShowToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Navigation items
  const navItems = [
    { label: "Home", path: "/home", icon: "🏠" },
    { label: "Dashboard", path: "/dashboard", icon: "📊" },
    { label: "My Ideas", path: "/myideas", icon: "💡" },
    { label: "Trending", path: "/trending", icon: "🔥" },
    { label: "Bookmarks", path: "/bookmark", icon: "🔖" },
    { label: "Social Hub", path: "/socialhub", icon: "🌐" },
  ];

  // Show toast notification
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
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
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
    showNotification(`${newMode ? "Dark" : "Light"} mode activated!`, "info");
  };

  const handleLogout = () => {
    logout();
    showNotification("✅ Logged out successfully!", "success");
    setTimeout(() => navigate("/signin"), 800);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setShowSearch(false);
      showNotification(`Searching for: ${searchQuery}`, "info");
    }
  };

  const getInitials = (name) => {
    return name?.charAt(0)?.toUpperCase() || "U";
  };

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <div className={`navbar-toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo Section */}
          <div className="navbar-logo" onClick={() => navigate("/home")}>
            <div className="logo-icon-wrapper">
              <span className="logo-icon">🚀</span>
              <span className="logo-icon-bg"></span>
            </div>
            <span className="logo-text">IdeaVault</span>
            <span className="logo-badge">Beta</span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="navbar-search-desktop" ref={searchRef}>
            <form onSubmit={handleSearch}>
              <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search ideas, projects, or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button 
                    type="button" 
                    className="search-clear"
                    onClick={() => setSearchQuery("")}
                  >
                    ✕
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Navigation Menu */}
          <div className="navbar-menu">
            {navItems.map((item) => (
              <div
                key={item.path}
                className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {location.pathname === item.path && (
                  <span className="nav-active-indicator"></span>
                )}
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="navbar-right">
            {/* Search Toggle - Mobile */}
            <button 
              className="search-toggle-mobile"
              onClick={() => setShowSearch(!showSearch)}
              aria-label="Search"
            >
              🔍
            </button>

            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <div className="theme-toggle-inner">
                <span className={`theme-icon ${darkMode ? "sun" : "moon"}`}>
                  {darkMode ? "☀️" : "🌙"}
                </span>
              </div>
            </button>

            {/* Profile Icon Only */}
            <div className="profile-container" ref={dropdownRef}>
              <button 
                className="profile-icon-btn" 
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                aria-label="Profile menu"
              >
                <div className="profile-avatar">
                  {getInitials(user?.name)}
                </div>
              </button>

              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">
                      {getInitials(user?.name)}
                    </div>
                    <div className="dropdown-user-info">
                      <h4>{user?.name || "Prasanna Kamireddi"}</h4>
                      <p>{user?.email || "prasanna@gmail.com"}</p>
                    </div>
                  </div>

                  <div className="dropdown-menu">
                    <div className="dropdown-item" onClick={() => { navigate("/profile"); setShowProfileDropdown(false); }}>
                      <span className="item-icon">👤</span>
                      <span className="item-label">My Profile</span>
                    </div>
                    <div className="dropdown-item" onClick={() => { navigate("/dashboard"); setShowProfileDropdown(false); }}>
                      <span className="item-icon">📊</span>
                      <span className="item-label">Dashboard</span>
                    </div>
                    <div className="dropdown-item" onClick={() => { navigate("/settings"); setShowProfileDropdown(false); }}>
                      <span className="item-icon">⚙️</span>
                      <span className="item-label">Settings</span>
                    </div>
                    <div className="dropdown-divider"></div>
                    <div className="dropdown-item logout" onClick={handleLogout}>
                      <span className="item-icon">🚪</span>
                      <span className="item-label">Sign Out</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showSearch && (
          <div className="mobile-search">
            <form onSubmit={handleSearch}>
              <div className="mobile-search-wrapper">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search ideas, projects, or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mobile-search-input"
                  autoFocus
                />
                <button 
                  type="button" 
                  className="mobile-search-close"
                  onClick={() => setShowSearch(false)}
                >
                  ✕
                </button>
              </div>
            </form>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;