import React, { useState } from "react";
import PriorityInbox from "./utils/PriorityInbox.jsx";

function App() {
  const [filter, setFilter] = useState("unread");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#1976d2" }}>Campus Notification Service</h1>

      {/* Filter dropdown */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <label htmlFor="filter" style={{ marginRight: "10px", fontWeight: "bold" }}>
          Filter by Status:
        </label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "6px 12px", borderRadius: "6px" }}
        >
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="all">All</option>
        </select>
      </div>

      {/* Priority Inbox component */}
      <PriorityInbox status={filter} />
    </div>
  );
}

export default App;
