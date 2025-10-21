// بروزرسانی شمارنده سبد
function updateCartCount() {
  const cartProducts = JSON.parse(localStorage.getItem('cartProducts') || '[]');
  const cartCountElem = document.getElementById('cart-count');
  if(cartCountElem) {
    cartCountElem.innerText = cartProducts.length;
  }
}

// اجرا در DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
});

let products = [];
let filteredProducts = [];

async function fetchProducts() {
  try {
    const res = await fetch('products.json');
    products = await res.json();
    filteredProducts = [...products];
    displayProducts(filteredProducts);
  } catch(err) {
    console.error('Error fetching products:', err);
    document.getElementById('product-list').innerHTML = '<p>Error loading products.</p>';
  }
}

function displayProducts(items){
  const container = document.getElementById('product-list');
  container.innerHTML = '';
  items.forEach(product=>{
    const card = document.createElement('div');
    card.classList.add('col-md-3','mb-4');
    card.innerHTML = `
      <div class="card h-100 product-card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">${product.description}</p>
          <p class="fw-bold">$${product.price}</p>
          <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filter by category
document.getElementById('filterCategory').addEventListener('change', function(){
  const cat = this.value;
  filteredProducts = cat==='all' ? [...products] : products.filter(p=>p.category===cat);
  displayProducts(filteredProducts);
});

// Sort by price
document.getElementById('sortPrice').addEventListener('change', function(){
  const val = this.value;
  if(val==='asc') filteredProducts.sort((a,b)=>a.price-b.price);
  if(val==='desc') filteredProducts.sort((a,b)=>b.price-a.price);
  displayProducts(filteredProducts);
});

// Search products
document.getElementById('searchInput').addEventListener('input', function(){
  const query = this.value.toLowerCase();
  filteredProducts = products.filter(p=>p.name.toLowerCase().includes(query));
  displayProducts(filteredProducts);
});

// Add to cart
document.addEventListener('click', function(e){
  if(e.target.classList.contains('add-to-cart')){
    const id = parseInt(e.target.dataset.id);
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const prod = products.find(p=>p.id===id);
    const existing = cart.find(i=>i.id===id);
    if(existing) existing.quantity++;
    else cart.push({...prod, quantity:1});
    localStorage.setItem('cartItems', JSON.stringify(cart));
    alert(`${prod.name} added to cart!`);
  }
});

fetchProducts();
