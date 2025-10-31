import React, { useState, useEffect } from 'react';
import { UserContext } from './context/UserContext';
import { getUserFromStorage, saveUserToStorage, removeUserFromStorage } from './utils/storage';

// Import components
import Header from './components/Header';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

import './App.css'; // We will replace this CSS file

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Effect 1: Check for session on initial render (No change)
  useEffect(() => {
    const savedUser = getUserFromStorage();
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // Effect 2: Sync session to localStorage (No change)
  useEffect(() => {
    if (currentUser && isLoggedIn) {
      saveUserToStorage(currentUser);
    } else {
      removeUserFromStorage();
    }
  }, [currentUser, isLoggedIn]);

  // --- UPDATED LOGIN FUNCTION ---
  const handleLogin = (username, email) => {
    // In a real app, you'd check these against a database.
    // For our project, we'll just accept them.
    const user = { username: username, email: email };
    setCurrentUser(user);
    setIsLoggedIn(true);
    // Our useEffect will now save this user to localStorage
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  const contextValue = {
    isLoggedIn,
    currentUser,
    handleLogin,
    handleLogout
  };

  return (
    // Add a wrapper div for the gradient background
    <UserContext.Provider value={contextValue}>
      <div className="app-container">
        <Header />
        <main>
          {!isLoggedIn ? <Login /> : <Dashboard />}
        </main>
      </div>
    </UserContext.Provider>
  );
}

export default App;