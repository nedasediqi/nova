// Auth module to handle simple login/logout functionality
const Auth = (function() {
  // Key used to store login state in localStorage
  const STORAGE_KEY = 'nova_auth_token';

  // Hardcoded valid credentials
  const VALID_CREDENTIALS = { username: 'admin', password: '1234' };


  // Store token in localStorage to indicate logged-in state
  function setToken() {
    localStorage.setItem(STORAGE_KEY, 'logged_in');
  }

  // Remove the token from localStorage (log out)
  function clearToken() {
    localStorage.removeItem(STORAGE_KEY);
  }

  // Check if the user is logged in by verifying the token
  function isLoggedIn() {
    return localStorage.getItem(STORAGE_KEY) === 'logged_in';
  }

  // --- Public API ---
  return {
    // Attempt to log in with provided credentials
    login({ username, password }) {
      if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
        setToken();               // Save login state
        location.replace('home.html'); // Redirect to home page
        return true;              // Indicate success
      }
      alert('Invalid credentials'); // Show error if login fails
      return false;                 // Indicate failure
    },

    // Log out the user
    logout() {
      clearToken();               // Remove login token
      location.replace('login.html'); // Redirect to login page
    },

    // Check login status
    isLoggedIn
  };
})();
