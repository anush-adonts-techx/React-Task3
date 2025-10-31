import React, { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
// Import icons
import { FiUser, FiMail, FiArrowRight } from "react-icons/fi";

function Login() {
  // Local state for the form inputs
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  // Get the handleLogin function from context
  const { handleLogin } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    if (username && email) {
      // Call the login function from App.jsx
      handleLogin(username, email);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Sign in to access your personal dashboard</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <div className="input-field">
              <FiUser className="input-icon" />
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email</label>
            <div className="input-field">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="login-button">
            Sign In <FiArrowRight />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
