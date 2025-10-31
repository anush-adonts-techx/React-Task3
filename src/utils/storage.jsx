// A key to use for storing the user in localStorage
const USER_KEY = "currentUser";

/**
 * Saves the user object to localStorage.
 * @param {object} user - The user object to save.
 */
export const saveUserToStorage = (user) => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Error saving to localStorage", error);
  }
};

/**
 * Retrieves the user object from localStorage.
 * @returns {object | null} The user object or null if not found.
 */
export const getUserFromStorage = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return null;
  }
};

//  Removes the user object from localStorage.

export const removeUserFromStorage = () => {
  try {
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error("Error removing from localStorage", error);
  }
};
