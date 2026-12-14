import React from "react";

export default function Filters({ search, setSearch, statusFilter, setStatusFilter }) {
  return (
    <div className="filters">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by student name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="status-filters">
        {["All", "Pending", "Responded", "Completed"].map((s) => (
          <button
            key={s}
            className={`filter-btn ${statusFilter === s ? "active" : ""}`}
            onClick={() => setStatusFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
