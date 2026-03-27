// Hamburger menu functionality
const hamburgerMenu = document.getElementById("hamburgerMenu");

if (hamburgerMenu) {
  hamburgerMenu.addEventListener("click", function (e) {
    e.stopPropagation();
    this.classList.toggle("active");
  });
}

// Close dropdown when clicking outside
document.addEventListener("click", function (e) {
  if (hamburgerMenu && !hamburgerMenu.contains(e.target)) {
    hamburgerMenu.classList.remove("active");
  }
});

// Login form handling
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email && password) {
      showSuccessMessage(
        loginForm,
        "Login successful! Redirecting to your profile...",
      );
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 2000);
    } else {
      showSuccessMessage(loginForm, "Please enter both email and password.");
    }
  });
}

// Password visibility toggle
const showPasswordBtn = document.getElementById("showPasswordBtn");
const passwordInput = document.getElementById("password");
if (showPasswordBtn && passwordInput) {
  showPasswordBtn.addEventListener("click", function () {
    const icon = this.querySelector("i");
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      passwordInput.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });
}

// Forgot password link (open modal)
const forgotPasswordLink = document.getElementById("forgotPassword");
const forgotModal = document.getElementById("forgotPasswordModal");
const closeModal = document.getElementById("closeForgotModal");
if (forgotPasswordLink && forgotModal) {
  forgotPasswordLink.addEventListener("click", function (event) {
    event.preventDefault();
    forgotModal.classList.add("show");
  });
}
if (closeModal && forgotModal) {
  closeModal.addEventListener("click", function () {
    forgotModal.classList.remove("show");
  });
  forgotModal.addEventListener("click", function (event) {
    if (event.target === forgotModal) {
      forgotModal.classList.remove("show");
    }
  });
}

// Forgot password form handling
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
if (forgotPasswordForm) {
  forgotPasswordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const resetEmail = document.getElementById("resetEmail").value.trim();

    if (resetEmail) {
      showSuccessMessage(
        forgotPasswordForm,
        "Reset link sent! Check your email.",
      );
      forgotPasswordForm.reset();
      setTimeout(() => {
        forgotModal.classList.remove("show");
      }, 3000);
    } else {
      showSuccessMessage(
        forgotPasswordForm,
        "Please enter a valid email address.",
      );
    }
  });
}

// Social login buttons
const googleBtn = document.querySelector(".googleBtn");
const facebookBtn = document.querySelector(".facebookBtn");
if (googleBtn) {
  googleBtn.addEventListener("click", function () {
    showSuccessMessage(loginForm, "Redirecting to Google login...");
  });
}
if (facebookBtn) {
  facebookBtn.addEventListener("click", function () {
    showSuccessMessage(loginForm, "Redirecting to Facebook login...");
  });
}

// Function to show success message
function showSuccessMessage(parentElement, message) {
  const successDiv = document.createElement("div");
  successDiv.textContent = message;
  successDiv.style.cssText = `
        background-color: var(--primary-color);
        color: var(--text-primary);
        padding: 10px 15px;
        border-radius: var(--border-radius);
        margin-top: 10px;
        font-size: 14px;
        text-align: center;
        opacity: 1;
        transition: opacity 0.5s ease;
        font-weight: 600;
    `;
  parentElement.appendChild(successDiv);
  setTimeout(() => {
    successDiv.style.opacity = "0";
    setTimeout(() => successDiv.remove(), 500);
  }, 3000);
}
