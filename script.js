// Get elements
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const togglePasswordBtn = document.getElementById("togglePassword");

// Simple email validation
function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

// Handle form submit
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent real submit for now

  // Reset errors
  emailError.textContent = "";
  passwordError.textContent = "";

  let isValid = true;

  // Validate email
  if (!emailInput.value.trim()) {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // Validate password
  if (!passwordInput.value.trim()) {
    passwordError.textContent = "Password is required.";
    isValid = false;
  } else if (passwordInput.value.trim().length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  // For now, just log the values (no backend yet)
  console.log("Email:", emailInput.value);
  console.log("Password:", passwordInput.value);
  console.log("Remember me:", document.getElementById("rememberMe").checked);

  alert("Login successful (demo)!");
});

// Toggle password visibility
togglePasswordBtn.addEventListener("click", function () {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
});
