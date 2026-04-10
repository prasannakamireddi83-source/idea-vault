// src/components/common/Toast.jsx
import React from "react";

const Toast = ({ notifications, onRemove }) => {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="toast-container">
      {notifications.map((notif) => (
        <div key={notif.id} className={`toast toast-${notif.type}`}>
          <span className="toast-icon">
            {notif.type === "success" ? "✓" : notif.type === "error" ? "⚠" : "ℹ"}
          </span>
          <span>{notif.message}</span>
          <button onClick={() => onRemove(notif.id)} className="toast-close">
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;