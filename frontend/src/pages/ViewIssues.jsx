import React, { useState } from "react";
import "../styles/ViewIssues.css";
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";
import api from "../api";

export default function ViewIssues({ social, onDelete, onStatusUpdate }) {
  const token = localStorage.getItem(ACCESS_TOKEN);
  const decode = jwtDecode(token);
  const [status, setStatus] = useState(social.status || "Submitted");

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      const response = await api.patch(
        `/api/social/update-status/${social.id}/`,
        { status: newStatus },
        
      );
      setStatus(newStatus);
      if (onStatusUpdate) onStatusUpdate(social.id, newStatus);
    } catch (error) {
      console.error("Error in fetching the status");
      alert("failed to update the status");
    }
  };

  const getStatusDisplay = (statusCode) => {
    const statusMap = {
      SUBMITTED: "Submitted",
      OPENED: "Opened",
      IN_PROGRESS: "In-Progress",
      RESOLVED: "Resolved",
    };
    return statusMap[statusCode] || statusCode;
  };

  return (
    <div className="issue-card">
      <div className="issue-header">
        <h2 className="issue-title">{social.title}</h2>
        <div>
          <span className={`severity-tag ${social.severity.toLowerCase()}`}>
            {social.severity}
          </span>{" "}
          &nbsp;
          {decode.is_staff === true ? (
            <select
              value={status}
              onChange={handleStatusChange}
              className="status-select"
            >
              <option value="Submitted">Submitted</option>
              <option value="Opened">Opened</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          ) : (
            <span className="status-badge">
              {getStatusDisplay(social.status || "Submitted")}
            </span>
          )}
        </div>
      </div>

      <p className="issue-description">{social.description}</p>
      <p className="issue-meta">
        <strong>Category:</strong> {social.category}
      </p>
      <p className="issue-meta">
        <strong>Location:</strong> {social.location}
      </p>
      {
        social.image && (
          <div className="issue-image-container">
            <img src={social.image} alt="Issue visual" className="issue-image"/>
          </div>
        )
      }

      {
        decode.is_staff === false ? (
          <button className="delete-button" onClick={() => onDelete(social.id)}>
        Delete
      </button>
        ) : (
          ""
        )
      }
    </div>
  );
}
