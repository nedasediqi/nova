document.getElementById('checkoutForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('email').value;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!emailPattern.test(email)){
    alert('Please enter a valid email!');
    return;
  }
  alert('Order placed successfully!');
  this.reset();
});
