// src/components/NavBar.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = ({
  onMenuClick,
  darkMode,
  onThemeToggle,
  showProfileDropdown,
  onProfileDropdownToggle,
  dropdownRef,
  navigate,
}) => {
  const location = useLocation();

  const navItems = [
    { path: "/trending", icon: "📈", label: "Trending" },
    { path: "/myideas", icon: "💡", label: "My Ideas" },
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/socialhub", icon: "🌐", label: "Social Hub" },
    { path: "/bookmark", icon: "🔖", label: "Bookmarks" },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar fixed-navbar">
      <div className="nav-left">
        <button className="menu-btn" onClick={onMenuClick}>
          ☰
        </button>
        <h2>IdeaVault</h2>
      </div>

      <div className="nav-links">
        {navItems.map((item) => (
          <button
            key={item.path}
            className={`nav-link ${isActive(item.path) ? "active" : ""}`}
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
        {/* Theme Toggle */}
        <button onClick={onThemeToggle} className="toggle" title="Toggle Theme">
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Profile Icon with Dropdown */}
        <div className="profile-container" ref={dropdownRef}>
          <button className="profile-btn" onClick={onProfileDropdownToggle}>
            <div className="avatar">P</div>
          </button>

          {showProfileDropdown && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="avatar-big">P</div>
                <div>
                  <h4>Prasanna</h4>
                  <p>prasanna@gmail.com</p>
                </div>
              </div>

              <div className="dropdown-items">
                <div onClick={() => { navigate("/profile"); onProfileDropdownToggle(); }}>
                  👤 My Profile
                </div>
                <div onClick={() => { navigate("/settings"); onProfileDropdownToggle(); }}>
                  ⚙️ Settings
                </div>
                <div onClick={() => { navigate("/myideas"); onProfileDropdownToggle(); }}>
                  💡 My Ideas
                </div>
                <div onClick={() => { navigate("/bookmark"); onProfileDropdownToggle(); }}>
                  🔖 Bookmarks
                </div>
                <div onClick={() => { navigate("/dashboard"); onProfileDropdownToggle(); }}>
                  📊 Dashboard
                </div>
                <div onClick={() => { navigate("/socialhub"); onProfileDropdownToggle(); }}>
                  🌐 Social Hub
                </div>
              </div>

              <div className="dropdown-footer">
                <div className="logout" onClick={() => {
                  onProfileDropdownToggle();
                }}>
                  Sign out
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;