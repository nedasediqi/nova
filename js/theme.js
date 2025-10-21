// Run when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Get the dark mode toggle button
  const toggleBtn = document.getElementById("darkModeToggle");

  // Get the saved theme from localStorage, default to "light"
  const savedTheme = localStorage.getItem("theme") || "light";

  // Apply saved theme on page load
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode"); // Enable dark mode
    toggleBtn.textContent = "🌙"; // Moon icon for dark mode
  } else {
    toggleBtn.textContent = "☀️"; // Sun icon for light mode
  }

  // Handle toggle button click
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode"); // Toggle dark mode class

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark"); // Save dark mode in localStorage
      toggleBtn.textContent = "🌙"; // Update icon to moon
    } else {
      localStorage.setItem("theme", "light"); // Save light mode in localStorage
      toggleBtn.textContent = "☀️"; // Update icon to sun
    }
  });
});
