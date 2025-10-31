import React from "react";

function DashboardCard({ icon, title, value, subtext, iconBgColor }) {
  return (
    <div className="dashboard-card">
      <div
        className="card-icon-wrapper"
        style={{ backgroundColor: iconBgColor }}
      >
        {icon}
      </div>
      <div className="card-content">
        <span className="card-title">{title}</span>
        <span className="card-value">{value}</span>
        <span className="card-subtext">{subtext}</span>
      </div>
    </div>
  );
}

export default DashboardCard;
