// -------------------- Products --------------------
let products = [];

async function fetchProducts() {
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");

  if (loading) loading.style.display = "block";
  if (error) error.textContent = "";

  try {
    const response = await fetch('data/products.json');
    if (!response.ok) throw new Error("Failed to load products!");
    products = await response.json();
    displayProducts(products);
  } catch (err) {
    console.error(err);
    if (error) error.textContent = "Error loading products. Please try again later.";
  } finally {
    if (loading) loading.style.display = "none";

    const selectedCategory = localStorage.getItem('selectedCategory');
    if (selectedCategory) {
      const filterSelect = document.getElementById('filterCategory');
      if (filterSelect) {
        filterSelect.value = selectedCategory;
        applyFilters();
        document.getElementById('productsContainer').scrollIntoView({ behavior: 'smooth' });
      }
      localStorage.removeItem('selectedCategory');
    }
  }
}

function displayProducts(list) {
  const container = document.getElementById("productsContainer");
  if (!container) return;
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = `<p class="text-center">No products found</p>`;
    return;
  }

  list.forEach(p => {
    container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body d-flex flex-column">
            <h5>${p.name}</h5>
            <p class="text-muted">${p.category}</p>
            <p class="fw-bold mb-2">$${p.price}</p>
            <button class="btn btn-primary mt-auto add-to-cart" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </div>`;
  });

  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => addToCart(parseInt(btn.dataset.id)));
  });
}

// -------------------- Add to Cart --------------------
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const idx = cart.findIndex(item => item.id === id);
  if (idx !== -1) {
    cart[idx].quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const badge = document.getElementById("cart-count");
  if (badge) badge.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// -------------------- Filter / Search / Sort --------------------
function applyFilters() {
  let filtered = [...products];
  const search = document.getElementById("searchInput")?.value.toLowerCase();
  const category = document.getElementById("filterCategory")?.value;
  const sort = document.getElementById("sortPrice")?.value;

  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));
  if (category && category !== "all") filtered = filtered.filter(p => p.category === category);
  if (sort === "asc") filtered.sort((a,b)=>a.price-b.price);
  if (sort === "desc") filtered.sort((a,b)=>b.price-a.price);

  displayProducts(filtered);
}

// -------------------- DOMContentLoaded --------------------
document.addEventListener("DOMContentLoaded", () => {
  // دسته‌بندی‌ها
  document.querySelectorAll('.category-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      localStorage.setItem('selectedCategory', link.dataset.category);
      window.location.href = 'home.html';
    });
  });

  // Login / Logout
  const userAuthLink = document.getElementById('userAuthLink');
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (userAuthLink) {
    if (isLoggedIn) {
      userAuthLink.innerHTML = `<a class="nav-link" href="#" id="logoutBtn">Logout</a>`;
      document.getElementById('logoutBtn').addEventListener('click', e => {
        e.preventDefault();
        localStorage.clear();
        window.location.href = 'login.html';
      });
    } else {
      userAuthLink.innerHTML = `<a class="nav-link" href="login.html">Login</a>`;
    }
  }
// -------------------- Dark Mode --------------------
function initDarkMode() {
  const toggleBtn = document.getElementById("darkModeToggle");
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") document.body.classList.add("dark-mode");

  const updateIcon = () => {
    toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "🌙" : "☀️";
  };

  updateIcon();

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    updateIcon();
  });
}

// -------------------- DOMContentLoaded --------------------
document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
  initDarkMode();

  document.getElementById("searchInput")?.addEventListener("input", applyFilters);
  document.getElementById("filterCategory")?.addEventListener("change", applyFilters);
  document.getElementById("sortPrice")?.addEventListener("change", applyFilters);
});
  // Back to Top
  const backBtn = document.getElementById("backToTopBtn");
  if (backBtn) {
    window.addEventListener("scroll", () => backBtn.style.display = window.scrollY > 200 ? "block" : "none");
    backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  fetchProducts();

  document.getElementById("searchInput")?.addEventListener("input", applyFilters);
  document.getElementById("filterCategory")?.addEventListener("change", applyFilters);
  document.getElementById("sortPrice")?.addEventListener("change", applyFilters);

  updateCartCount();
});
