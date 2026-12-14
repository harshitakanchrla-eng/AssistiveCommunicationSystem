import React, { useState } from "react";
import { sendTeacherResponse, markCompleted, updateRequestStatus } from "../services/requestService";

const QUICK_REPLIES = [
  "I am coming.",
  "Come to classroom.",
  "Wait for me.",
  "Your request is received.",
  "Emergency help is on the way.",
  "Please wait a moment."
];

const TYPE_ICONS = {
  EMERGENCY: "🚨",
  WATER: "💧",
  FOOD: "🍎",
  TOILET: "🚻",
  HELP: "❓",
  "CALL TEACHER": "📞"
};

export default function RequestCard({ request, onUpdate }) {
  const [showResponseForm, setShowResponseForm] = useState(false);
  const [customReply, setCustomReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEmergency = request.requestType === "EMERGENCY";
  const isPending = request.status === "Pending";
  const isResponded = request.status === "Responded";

  const formatTime = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  };

  const handleIAmComing = async () => {
    setLoading(true);
    setError("");
    const res = await updateRequestStatus(request.id, "Responded", "I am coming.");
    setLoading(false);
    if (!res.success) setError(res.error || "Failed to update");
    else if (onUpdate) onUpdate();
  };

  const handleSendResponse = async () => {
    if (!customReply.trim()) {
      setError("Please enter a response");
      return;
    }
    setLoading(true);
    setError("");
    const res = await sendTeacherResponse(request.id, customReply.trim());
    setLoading(false);
    if (res.success) {
      setShowResponseForm(false);
      setCustomReply("");
      if (onUpdate) onUpdate();
    } else {
      setError(res.error || "Failed to send");
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    setError("");
    const res = await markCompleted(request.id);
    setLoading(false);
    if (!res.success) setError(res.error || "Failed to complete");
    else if (onUpdate) onUpdate();
  };

  const handleQuickReply = (text) => {
    setCustomReply(text);
  };

  return (
    <div className={`request-card ${isEmergency ? "emergency" : ""} ${request.status.toLowerCase()}`}>
      <div className="card-header">
        <div className="request-type">
          <span className="type-icon">{TYPE_ICONS[request.requestType] || "📋"}</span>
          <span className="type-label">{request.requestType}</span>
          {isEmergency && <span className="emergency-tag">EMERGENCY</span>}
        </div>
        <span className={`status-badge status-${request.status.toLowerCase()}`}>
          {request.status}
        </span>
      </div>

      <div className="card-body">
        <div className="student-info">
          <strong>{request.studentName}</strong>
          <span className="student-id">ID: {request.studentId}</span>
        </div>
        <p className="request-message">{request.message || request.requestType}</p>
        <div className="request-meta">
          <span>🕒 {formatTime(request.createdAt)}</span>
          {request.teacherReply && (
            <span className="teacher-reply">💬 {request.teacherReply}</span>
          )}
        </div>
      </div>

      {error && <div className="card-error">{error}</div>}

      {(isPending || isResponded) && (
        <div className="card-actions">
          {isPending && (
            <>
              <button
                className="btn btn-primary"
                onClick={handleIAmComing}
                disabled={loading}
              >
                {loading ? "..." : "I am coming"}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowResponseForm(!showResponseForm)}
                disabled={loading}
              >
                Send Response
              </button>
            </>
          )}
          <button
            className="btn btn-success"
            onClick={handleComplete}
            disabled={loading}
          >
            {loading ? "..." : "Complete"}
          </button>
        </div>
      )}

      {showResponseForm && (
        <div className="response-form">
          <label>Your response:</label>
          <textarea
            value={customReply}
            onChange={(e) => setCustomReply(e.target.value)}
            placeholder="Type your message to the student..."
            rows={2}
          />
          <div className="quick-replies">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                className="quick-reply-btn"
                onClick={() => handleQuickReply(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSendResponse} disabled={loading}>
              Send
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setShowResponseForm(false);
                setCustomReply("");
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
