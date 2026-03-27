document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      const icon = menuToggle.querySelector("i");

      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      if (
        !event.target.closest(".navContainer") &&
        navLinks.classList.contains("active")
      ) {
        navLinks.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("contactName").value;
      const email = document.getElementById("contactEmail").value;
      const subject = document.getElementById("contactSubject").value;
      const message = document.getElementById("contactMessage").value;

      // Validate form
      if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
        showToast("Please fill in all required fields", "error");
        return;
      }

      // Show success message
      showToast(
        "Thank you for your message! We'll get back to you soon.",
        "success",
      );

      // Reset form
      this.reset();

      console.log("Contact Form:", {
        name: name,
        email: email,
        subject: subject,
        message: message,
      });
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faqItem");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faqQuestion");

    question.addEventListener("click", function () {
      // Close all other FAQ items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current FAQ item
      item.classList.toggle("active");
    });
  });

  // Newsletter Forms
  const newsletterForms = document.querySelectorAll(".newsletterForm");

  newsletterForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;

      if (email) {
        showToast("Thank you for subscribing to our newsletter!", "success");
        this.reset();
      } else {
        showToast("Please enter a valid email address", "error");
      }
    });
  });

  // Team Social Links Hover Effect
  const teamSocialLinks = document.querySelectorAll(".teamSocial a");

  teamSocialLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.1)";
    });

    link.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
    });
  });

  // Stats Animation (Simple counter effect)
  const statNumbers = document.querySelectorAll(".statNumber");

  function animateStats() {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.textContent.replace(/[^0-9]/g, ""));
      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        stat.textContent = Math.floor(current).toLocaleString() + "+";
      }, 20);
    });
  }

  // Trigger stats animation when section is in view
  const statsSection = document.querySelector(".statsGrid");
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    });
    observer.observe(statsSection);
  }

  // Smooth Scrolling for Anchor Links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  // Toast Notification Function
  function showToast(message, type) {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    // Style the toast
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.padding = "12px 24px";
    toast.style.borderRadius = "var(--border-radius)";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "10000";
    toast.style.boxShadow = "var(--shadow-lg)";
    toast.style.transition = "all 0.3s ease";
    toast.style.fontSize = "0.95rem";
    toast.style.maxWidth = "300px";

    // Set background color and text color based on type
    if (type === "success") {
      toast.style.backgroundColor = "var(--primary-color)";
      toast.style.color = "var(--text-primary)";
    } else if (type === "error") {
      toast.style.backgroundColor = "var(--accent-color)";
      toast.style.color = "var(--text-on-dark)";
    } else if (type === "info") {
      toast.style.backgroundColor = "var(--secondary-color)";
      toast.style.color = "var(--text-on-dark)";
    }

    // Add to page
    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }
});
