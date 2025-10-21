// -------------------- Update Cart Count --------------------
// Updates the cart count in the navbar
function updateCartCount() {
  const cartProducts = JSON.parse(localStorage.getItem('cartProducts') || '[]'); // Get cart from localStorage
  const cartCountElem = document.getElementById('cart-count'); // Get cart count element
  if(cartCountElem) {
    cartCountElem.innerText = cartProducts.length; // Update cart count
  }
}

// Run on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount(); // Initialize cart count
});

// -------------------- Checkout Steps --------------------
let currentStep = 1; // Current step number
const totalSteps = 3; // Total number of steps

const steps = document.querySelectorAll('.step'); // Get all step elements
const progress = document.getElementById('checkoutProgress'); // Progress bar element
const nextBtn = document.getElementById('nextBtn'); // Next button
const prevBtn = document.getElementById('prevBtn'); // Previous button

// Show a specific step
function showStep(n){
  steps.forEach((step,i)=>{
    step.classList.toggle('d-none', i!==n-1); // Hide all except current
  });
  progress.style.width = `${(n/totalSteps)*100}%`; // Update progress bar width
  progress.textContent = `Step ${n} of ${totalSteps}`; // Update progress text
  prevBtn.disabled = n===1; // Disable previous button on first step
  nextBtn.textContent = n===totalSteps ? 'Place Order' : 'Next'; // Change button text on last step
}

// Handle Next button click
nextBtn.addEventListener('click', ()=>{
  if(currentStep<totalSteps){
    currentStep++;
    showStep(currentStep);
  } else {
    // Final confirmation
    showConfirmationModal();
  }
});

// Handle Previous button click
prevBtn.addEventListener('click', ()=>{
  if(currentStep>1){
    currentStep--;
    showStep(currentStep);
  }
});

// Initialize first step
showStep(currentStep);

// -------------------- Confirmation Modal --------------------
function showConfirmationModal(){
  const name = document.getElementById('name').value; // Get user name
  const email = document.getElementById('email').value; // Get user email
  const modalBody = document.getElementById('orderSummary'); // Modal content element
  modalBody.textContent = `Order for ${name} (${email}) confirmed!`; // Show order summary

  const orderModal = new bootstrap.Modal(document.getElementById('orderModal')); // Initialize Bootstrap modal
  orderModal.show(); // Show modal

  document.getElementById('checkoutForm').reset(); // Reset form fields
  localStorage.removeItem('cartItems'); // Clear cart items from localStorage
}
