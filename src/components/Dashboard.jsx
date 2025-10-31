import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import DashboardCard from "./DashboardCard";
import ActivityItem from "./ActivityItem";
// Import icons for the dashboard cards
import { FiUser, FiMail, FiClock } from "react-icons/fi";

function Dashboard() {
  const { currentUser } = useContext(UserContext);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-wrapper">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h2>Welcome back, {currentUser.username}!</h2>
        <p>Today is {today}</p>
      </div>

      {/* 3-Card Grid */}
      <div className="dashboard-cards-grid">
        <DashboardCard
          icon={<FiUser />}
          iconBgColor="#e0f7fa"
          title="Profile"
          value={currentUser.username}
          subtext="Active user"
        />
        <DashboardCard
          icon={<FiMail />}
          iconBgColor="#fff3e0"
          title="Email"
          value={currentUser.email}
          subtext="Verified account"
        />
        <DashboardCard
          icon={<FiClock />}
          iconBgColor="#e8f5e9"
          title="Last Login"
          value="Today"
          subtext="Session active"
        />
      </div>

      {/* Recent Activity Card */}
      <div className="recent-activity-card">
        <h3>Recent Activity</h3>
        <p>Your recent dashboard activities</p>
        <div className="activity-list">
          <ActivityItem
            text="Successfully logged in"
            time="Just now"
            type="login"
          />
          <ActivityItem
            text="Dashboard accessed"
            time="Just now"
            type="access"
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
