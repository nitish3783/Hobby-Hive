document.addEventListener("DOMContentLoaded", function () {
  // Function to show success
  function showSuccessMessage(parentElement, message) {
    const successDiv = document.createElement("div");
    successDiv.textContent = message;
    successDiv.style.cssText = `
            background-color:  #F4B400;
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            margin-top: 10px;
            font-size: 14px;
            text-align: center;
            opacity: 1;
            transition: opacity 0.5s ease;
        `;
    parentElement.appendChild(successDiv);
    setTimeout(() => {
      successDiv.style.opacity = "0";
      setTimeout(() => successDiv.remove(), 500);
    }, 3000);
  }

  // Password visibility toggles
  const showSignupPasswordBtn = document.getElementById(
    "showSignupPasswordBtn",
  );
  const signupPassword = document.getElementById("signupPassword");
  if (showSignupPasswordBtn && signupPassword) {
    showSignupPasswordBtn.addEventListener("click", function () {
      const icon = this.querySelector("i");
      if (signupPassword.type === "password") {
        signupPassword.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        signupPassword.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  }

  const showConfirmPasswordBtn = document.getElementById(
    "showConfirmPasswordBtn",
  );
  const confirmPassword = document.getElementById("confirmPassword");
  if (showConfirmPasswordBtn && confirmPassword) {
    showConfirmPasswordBtn.addEventListener("click", function () {
      const icon = this.querySelector("i");
      if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        confirmPassword.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  }

  // Password requirements validation
  const lengthReq = document.getElementById("lengthReq");
  const numberReq = document.getElementById("numberReq");
  const passwordMatch = document.getElementById("passwordMatch");

  function validatePassword() {
    const password = signupPassword.value;
    const confirm = confirmPassword.value;

    if (password.length >= 8) {
      lengthReq.classList.add("valid");
    } else {
      lengthReq.classList.remove("valid");
    }

    if (/\d/.test(password)) {
      numberReq.classList.add("valid");
    } else {
      numberReq.classList.remove("valid");
    }

    if (password && confirm && password === confirm) {
      passwordMatch.classList.add("valid");
    } else {
      passwordMatch.classList.remove("valid");
    }
  }

  signupPassword.addEventListener("input", validatePassword);
  confirmPassword.addEventListener("input", validatePassword);

  // Profile image upload preview
  const profileImageInput = document.getElementById("profileImage");
  const profilePreview = document.getElementById("profilePreview");
  const uploadPreview = document.querySelector(".uploadPreview");

  if (uploadPreview && profileImageInput) {
    uploadPreview.addEventListener("click", function () {
      profileImageInput.click();
    });
  }

  if (profileImageInput && profilePreview) {
    profileImageInput.addEventListener("change", function (event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          profilePreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Signup form handling
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = signupPassword.value;
      const confirm = confirmPassword.value;
      const terms = document.getElementById("termsAgreement").checked;
      const interests = document.querySelectorAll(
        'input[name="interests"]:checked',
      );

      let isValid = true;
      let errors = [];

      if (!name) {
        isValid = false;
        errors.push("Please enter your full name.");
      }
      if (!email) {
        isValid = false;
        errors.push("Please enter a valid email.");
      }
      if (password.length < 8 || !/\d/.test(password)) {
        isValid = false;
        errors.push(
          "Password must be at least 8 characters and contain a number.",
        );
      }
      if (password !== confirm) {
        isValid = false;
        errors.push("Passwords do not match.");
      }
      if (!terms) {
        isValid = false;
        errors.push("You must agree to the Terms of Service.");
      }
      if (interests.length === 0) {
        isValid = false;
        errors.push("Please select at least one interest.");
      }

      if (isValid) {
        showSuccessMessage(
          signupForm,
          "Account created successfully! Redirecting to login...",
        );
        signupForm.reset();
        lengthReq.classList.remove("valid");
        numberReq.classList.remove("valid");
        passwordMatch.classList.remove("valid");
        setTimeout(() => {
          window.location.href = "login.html";
        }, 2000);
      } else {
        showSuccessMessage(signupForm, errors.join(" "));
      }
    });
  }
});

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

// Social signup buttons
const googleBtn = document.querySelector(".google-btn");
const facebookBtn = document.querySelector(".facebook-btn");

if (googleBtn) {
  googleBtn.addEventListener("click", function () {
    showSuccessMessage(
      this.parentElement.parentElement,
      "Google signup would be implemented here!",
    );
  });
}

if (facebookBtn) {
  facebookBtn.addEventListener("click", function () {
    showSuccessMessage(
      this.parentElement.parentElement,
      "Facebook signup would be implemented here!",
    );
  });
}
