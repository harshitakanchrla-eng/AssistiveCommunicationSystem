import React from "react";

export default function Stats({ requests }) {
  const totalStudents = new Set(requests.map((r) => r.studentId)).size || 3;
  const pending = requests.filter((r) => r.status === "Pending").length;
  const emergency = requests.filter(
    (r) => r.requestType === "EMERGENCY" && r.status === "Pending"
  ).length;
  const completed = requests.filter((r) => r.status === "Completed").length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon students">👥</div>
        <div className="stat-info">
          <span className="stat-value">{totalStudents}</span>
          <span className="stat-label">Total Students</span>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon pending">⏳</div>
        <div className="stat-info">
          <span className="stat-value">{pending}</span>
          <span className="stat-label">Pending Requests</span>
        </div>
      </div>
      <div className="stat-card emergency-stat">
        <div className="stat-icon emergency">🚨</div>
        <div className="stat-info">
          <span className="stat-value">{emergency}</span>
          <span className="stat-label">Emergency Alerts</span>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon completed">✅</div>
        <div className="stat-info">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>
    </div>
  );
}
