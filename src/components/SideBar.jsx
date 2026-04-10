// src/components/home/Sidebar.jsx
import React from "react";
import "./SideBar.css"
const Sidebar = React.forwardRef(({ isOpen, onClose, location, navigate }, ref) => {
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

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div ref={ref} className={`sidebar ${isOpen ? "show" : ""}`}>
      <div className="sidebar-header">
        <div className="logo-box">🚀</div>
        {isOpen && <h2>IdeaVault</h2>}
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
            onClick={() => handleNavigation(item.path)}
            title={item.label}
          >
            <span className="menu-icon">{item.icon}</span>
            {isOpen && <span className="menu-text">{item.label}</span>}
          </li>
        ))}
      </ul>

      {isOpen && (
        <div className="sidebar-footer">
          <button className="post-btn" onClick={() => { navigate("/post"); onClose(); }}>
            ⚡ Post an Idea
          </button>
        </div>
      )}
    </div>
  );
});

Sidebar.displayName = "Sidebar";

export default Sidebar;