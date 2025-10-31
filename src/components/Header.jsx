import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
// Import icons
import { FiAperture, FiLogOut } from "react-icons/fi";

function Header() {
  const { isLoggedIn, currentUser, handleLogout } = useContext(UserContext);

  return (
    <header className="app-header">
      <div className="logo">
        <FiAperture className="logo-icon" />
        <h1>Personal Dashboard</h1>
      </div>

      <nav className="user-nav">
        {isLoggedIn && currentUser ? (
          <>
            <span className="welcome-message">
              Welcome back, {currentUser.username}
            </span>
            <button onClick={handleLogout} className="logout-button">
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <span className="login-prompt">
            Please log in to access your dashboard
          </span>
        )}
      </nav>
    </header>
  );
}

export default Header;
