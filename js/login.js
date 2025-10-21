document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');

  loginForm.addEventListener('submit', function(e){
    e.preventDefault();

    const input = document.getElementById('input').value.trim();
    const password = document.getElementById('password').value;

    // خواندن اطلاعات ذخیره‌شده در localStorage
    const storedEmail = localStorage.getItem('user_email');
    const storedUsername = localStorage.getItem('user_username');
    const storedPassword = localStorage.getItem('user_password');
    const storedFullName = localStorage.getItem('user_fullName');

    if((input === storedEmail || input === storedUsername) && password === storedPassword){
      // ذخیره session
      sessionStorage.setItem('session_username', storedUsername);
      sessionStorage.setItem('session_fullName', storedFullName);
      sessionStorage.setItem('session_email', storedEmail);
      sessionStorage.setItem('isLoggedIn', 'true');

      alert(`Welcome, ${storedFullName}!`);
      window.location.href = "index.html";
    } else {
      alert("Incorrect email/username or password!");
    }
  });
});
