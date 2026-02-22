// src/utils/auth.js

export const isUserLoggedIn = () => {
  try {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    // Check if user & token exist
    if (user && token) {
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error checking login status:", error);
    return false;
  }
};

export const logoutUser = () => {
  try {
    // Remove user & token from localStorage
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect to login
    window.location.href = "/login";
  } catch (error) {
    console.error("Error logging out:", error);
  }
};
