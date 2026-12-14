import React from "react";
import { DEMO_MODE } from "../config";

export default function Header({ connectionStatus }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🤝</span>
          <div>
            <h1>Assistive Communication</h1>
            <p className="subtitle">Teacher Dashboard</p>
          </div>
        </div>
      </div>
      <div className="header-right">
        {/* Demo Mode badge completely removed */}
        <div className={`connection-status ${connectionStatus}`}>
          <span className="status-dot"></span>
          {connectionStatus === "connected" ? "Connected" : "Offline"}
        </div>
      </div>
    </header>
  );
}