import React from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

function ActivityItem({ text, time, type }) {
  // Conditionally render icon based on 'type' prop
  const icon =
    type === "login" ? (
      <FiCheck className="activity-icon-shape" />
    ) : (
      <FiArrowUpRight className="activity-icon-shape" />
    );

  return (
    <div className="activity-item">
      <div className={`activity-icon-wrapper ${type}`}>{icon}</div>
      <div className="activity-text">
        <span className="activity-main-text">{text}</span>
        <span className="activity-time">{time}</span>
      </div>
      <div className="activity-action-icon">
        <FiArrowUpRight />
      </div>
    </div>
  );
}

export default ActivityItem;
