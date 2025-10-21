document.addEventListener("DOMContentLoaded", function() {
  const cartContainer = document.getElementById('cartItemsContainer');
  const totalPriceElem = document.getElementById('cartTotalPrice');
  const totalItemsElem = document.getElementById('cartTotalItems');

  function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || "[]");
    cartContainer.innerHTML = "";
    let totalPrice = 0, totalItems = 0;

    if(cart.length === 0){
      cartContainer.innerHTML = `<p class="text-center text-muted">Your cart is empty. Start shopping now!</p>`;
      totalPriceElem.textContent = "0.00";
      totalItemsElem.textContent = "0";
      return;
    }

    cart.forEach((item, index) => {
      totalItems += item.quantity;
      totalPrice += item.price * item.quantity;

      const itemDiv = document.createElement('div');
      itemDiv.classList.add('card', 'mb-3');
      itemDiv.innerHTML = `
        <div class="row g-0 align-items-center">
          <div class="col-md-4">
          <img src="${item.image}" class="img-fluid rounded-start" alt="Product image of ${item.name}">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text">Price: $${item.price}</p>
              <p class="card-text">Quantity: 
      <button class="btn btn-sm btn-outline-secondary decrease" data-index="${index}" aria-label="Decrease quantity of ${item.name}">-</button>
      <button class="btn btn-sm btn-outline-secondary increase" data-index="${index}" aria-label="Increase quantity of ${item.name}">+</button>
      <button class="btn btn-sm btn-danger remove-item" data-index="${index}" aria-label="Remove ${item.name} from cart">Remove</button>

            </div>
          </div>
        </div>
      `;
      cartContainer.appendChild(itemDiv);
    });

    totalPriceElem.textContent = totalPrice.toFixed(2);
    totalItemsElem.textContent = totalItems;

    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', function(){
        const idx = parseInt(this.dataset.index);
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateNavbarCartCount();
      });
    });

    document.querySelectorAll('.increase').forEach(btn => {
      btn.addEventListener('click', function(){
        const idx = parseInt(this.dataset.index);
        cart[idx].quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateNavbarCartCount();
      });
    });

    document.querySelectorAll('.decrease').forEach(btn => {
      btn.addEventListener('click', function(){
        const idx = parseInt(this.dataset.index);
        if(cart[idx].quantity > 1){
          cart[idx].quantity -= 1;
        } else {
          cart.splice(idx,1);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateNavbarCartCount();
      });
    });
  }

  function updateNavbarCartCount(){
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const badge = document.getElementById("cart-count");
if (badge) {
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  badge.innerText = count;
  badge.style.display = count > 0 ? "inline-block" : "none";
}
  }

  loadCart();
});
