// Fetch and load the navbar HTML
fetch('navbar.html')
  .then(res => res.text())
  .then(html => {
    // Insert the navbar into the page
    document.getElementById('navbarContainer').innerHTML = html;

    // Manage Login/Logout links
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userAuthLink = document.getElementById('userAuthLink');
    if (userAuthLink) {
      if (isLoggedIn) {
        // Show logout button if user is logged in
        userAuthLink.innerHTML = `<a class="nav-link" href="#" id="logoutBtn">Logout</a>`;
        document.getElementById('logoutBtn').addEventListener('click', e => {
          e.preventDefault();
          localStorage.clear(); // Clear all localStorage
          window.location.href = 'login.html'; // Redirect to login page
        });
      } else {
        // Show login link if user is not logged in
        userAuthLink.innerHTML = `<a class="nav-link" href="login.html">Login</a>`;
      }
    }

    // Handle category clicks in the navbar
    document.querySelectorAll('.category-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const category = link.dataset.category;

        // Save selected category in localStorage
        localStorage.setItem('selectedCategory', category);

        // Redirect to home page
        window.location.href = 'home.html';
      });
    });
  });

// After navbar is loaded (duplicate fetch)
fetch('navbar.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('navbarContainer').innerHTML = html;

    // Login/Logout
    const userAuthLink = document.getElementById('userAuthLink');
    if (userAuthLink) {
      if (Auth.isLoggedIn()) {
        userAuthLink.innerHTML = `<a class="nav-link" href="#" id="logoutBtn">Logout</a>`;
        document.getElementById('logoutBtn').addEventListener('click', e => {
          e.preventDefault();
          Auth.logout();
        });
      } else {
        userAuthLink.innerHTML = `<a class="nav-link" href="login.html">Login</a>`;
      }
    }

    // Category clicks
    document.querySelectorAll('.category-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        localStorage.setItem('selectedCategory', link.dataset.category);
        window.location.href = 'home.html';
      });
    });

    // Dark mode button
    initDarkMode();

    // Update cart
    updateCartCount();
  });
