import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import Filters from "./components/Filters";
import RequestCard from "./components/RequestCard";
import { subscribeToRequests } from "./services/requestService";
import { DEMO_MODE } from "./config";
import "./App.css";

function App() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [connectionStatus, setConnectionStatus] = useState(DEMO_MODE ? "demo" : "connecting");

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToRequests((data) => {
      setRequests(data);
      setLoading(false);
      setConnectionStatus(DEMO_MODE ? "demo" : "connected");
    });
    return () => unsubscribe();
  }, []);

  const filtered = requests.filter((r) => {
    const matchesSearch =
      !search ||
      r.studentName.toLowerCase().includes(search.toLowerCase()) ||
      r.studentId.toLowerCase().includes(search.toLowerCase()) ||
      r.requestType.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort: Emergency Pending first, then by time desc
  const sorted = [...filtered].sort((a, b) => {
    if (a.requestType === "EMERGENCY" && a.status === "Pending" && !(b.requestType === "EMERGENCY" && b.status === "Pending")) {
      return -1;
    }
    if (b.requestType === "EMERGENCY" && b.status === "Pending" && !(a.requestType === "EMERGENCY" && a.status === "Pending")) {
      return 1;
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="app">
      <Header connectionStatus={connectionStatus} />
      <main className="main-content">
        <Stats requests={requests} />
        <Filters
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <section className="requests-section">
          <h2>
            Student Requests
            <span className="count">({sorted.length})</span>
          </h2>

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading requests...</p>
            </div>
          )}

          {!loading && sorted.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <h3>No requests found</h3>
              <p>
                {search || statusFilter !== "All"
                  ? "Try changing your search or filter."
                  : "Waiting for students to send requests..."}
              </p>
            </div>
          )}

          <div className="requests-grid">
            {sorted.map((req) => (
              <RequestCard key={req.id} request={req} />
            ))}
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>Two-Way Assistive Communication System &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
