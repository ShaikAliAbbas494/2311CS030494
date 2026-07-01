import React, { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { getTopNotifications } from "../utils/priority";
import { logger } from "../middleware/logger";

function PriorityInbox() {
  const [topNotifications, setTopNotifications] = useState([]);

  useEffect(() => {
    async function loadNotifications() {
      logger("Fetching notifications from API");
      const data = await fetchNotifications("unread");
      setTopNotifications(getTopNotifications(10, data));
    }
    loadNotifications();
  }, []);

  return (
    <div style={{ width: "60%", margin: "auto", padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", color: "#1976d2" }}>Priority Inbox</h2>
      {topNotifications.map((n) => (
        <div key={n.id} style={{
          background: "#f4f4f4",
          margin: "10px 0",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
        }}>
          <p style={{ fontWeight: "bold" }}>{n.message}</p>
          <small style={{ color: "#555" }}>{n.type} — {n.date}</small>
        </div>
      ))}
    </div>
  );
}

export default PriorityInbox;
