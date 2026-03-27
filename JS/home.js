document.addEventListener("DOMContentLoaded", function () {
  console.log("Home page loaded successfully.");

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

  // Community Interactions (Like and Comment)
  const likeButtons = document.querySelectorAll(".likeBtn");
  const commentButtons = document.querySelectorAll(".commentBtn");

  likeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");

      if (icon.classList.contains("far")) {
        icon.classList.remove("far");
        icon.classList.add("fas");
        icon.style.color = "#FF6F61";

        // Update the like count
        const text = this.textContent || this.innerText;
        const countMatch = text.match(/\d+/);
        if (countMatch) {
          let count = parseInt(countMatch[0]) + 1;
          this.innerHTML = `<i class="fas fa-heart"></i> ${count}`;
        }
        showToast("Post liked!", "success");
      } else {
        icon.classList.remove("fas");
        icon.classList.add("far");
        icon.style.color = "";

        // Update the like count
        const text = this.textContent || this.innerText;
        const countMatch = text.match(/\d+/);
        if (countMatch) {
          let count = parseInt(countMatch[0]) - 1;
          this.innerHTML = `<i class="far fa-heart"></i> ${count}`;
        }
        showToast("Post unliked.", "info");
      }
    });
  });

  commentButtons.forEach((button) => {
    button.addEventListener("click", function () {
      showToast("Comment feature coming soon!", "info");
    });
  });

  // Newsletter Form (Footer)
  const newsletterForm = document.querySelector(".newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value;

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (email && emailRegex.test(email)) {
        showToast("Thank you for subscribing to our newsletter!", "success");
        emailInput.value = "";
      } else {
        showToast("Please enter a valid email address.", "error");
      }
    });
  }

  // ===== TESTIMONIALS SECTION FUNCTIONALITY =====
  // Testimonial Cards Hover Effects
  const testimonialCards = document.querySelectorAll(".testimonialCard");

  testimonialCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = this.classList.contains("featured")
        ? "scale(1.02) translateY(-8px)"
        : "translateY(-8px)";
      this.style.boxShadow = "var(--shadow-lg)";

      if (this.classList.contains("featured")) {
        this.style.borderColor = "var(--accent-color)";
        this.style.boxShadow = "0 15px 35px rgba(244, 180, 0, 0.2)";
      }
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = this.classList.contains("featured")
        ? "scale(1.02)"
        : "translateY(0)";
      this.style.boxShadow = "var(--shadow)";

      if (this.classList.contains("featured")) {
        this.style.borderColor = "var(--primary-color)";
      }
    });

    // Optional click to view full testimonial
    card.addEventListener("click", function (e) {
      if (
        e.target.tagName === "A" ||
        e.target.closest("a") ||
        e.target.tagName === "BUTTON"
      ) {
        return;
      }
      showToast("View full testimonial coming soon!", "info");
    });
  });

  // Testimonial Stats Counter Animation
  const statValues = document.querySelectorAll(".statValue");
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;

    statValues.forEach((stat) => {
      if (stat.classList.contains("animated")) return;

      const text = stat.innerText;
      const isRating = text.includes("/");

      if (isRating) {
        const ratingPart = text.split("/")[0];
        const ratingNum = parseFloat(ratingPart);
        animateNumber(stat, 0, ratingNum, 1500, true);
      } else {
        const cleanText = text.replace(/[+,%]/g, "");
        const targetNum = parseInt(cleanText.replace(/,/g, ""));

        if (!isNaN(targetNum)) {
          const suffix = text.includes("+")
            ? "+"
            : text.includes("%")
              ? "%"
              : "";
          animateNumber(stat, 0, targetNum, 2000, false, suffix);
        }
      }

      stat.classList.add("animated");
    });

    statsAnimated = true;
  }

  function animateNumber(
    element,
    start,
    end,
    duration,
    hasDecimal = false,
    suffix = "",
  ) {
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      if (hasDecimal) {
        const current = (progress * end).toFixed(1);
        element.innerText = `${current}/5`;
      } else {
        let current = Math.floor(progress * end);
        if (end >= 1000) {
          current = current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        element.innerText = `${current}${suffix}`;
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        if (hasDecimal) {
          element.innerText = `${end.toFixed(1)}/5`;
        } else {
          let finalValue = end.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          element.innerText = `${finalValue}${suffix}`;
        }
      }
    };

    window.requestAnimationFrame(step);
  }

  // Intersection Observer for Stats Animation
  const testimonialsSection = document.querySelector(".testimonialsSection");

  if (testimonialsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(testimonialsSection);
  }

  // Rating Stars Hover Effect
  const testimonialRatings = document.querySelectorAll(".testimonialRating");

  testimonialRatings.forEach((rating) => {
    rating.addEventListener("mouseenter", function () {
      const stars = this.querySelectorAll("i");
      stars.forEach((star, index) => {
        setTimeout(() => {
          star.style.transform = "scale(1.2)";
          star.style.transition = "transform 0.2s ease";
        }, index * 50);
      });
    });

    rating.addEventListener("mouseleave", function () {
      const stars = this.querySelectorAll("i");
      stars.forEach((star) => {
        star.style.transform = "scale(1)";
      });
    });
  });

  // Share Story Button
  const shareStoryBtn = document.querySelector(
    ".testimonialsSection .btnPrimary",
  );

  if (shareStoryBtn && shareStoryBtn.textContent.includes("Share Your Story")) {
    shareStoryBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // Check if user is logged in
      const isLoggedIn = false;

      if (isLoggedIn) {
        showToast("Share your story feature coming soon!", "info");
      } else {
        showToast("Please log in to share your story", "info");
        setTimeout(() => {
          window.location.href = "login.html?redirect=community";
        }, 1500);
      }
    });
  }

  // Read More Stories Button
  const readMoreBtn = document.querySelector(
    ".testimonialsSection .btnSecondary",
  );

  if (readMoreBtn && readMoreBtn.textContent.includes("Read More Stories")) {
    readMoreBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // Button animation
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 200);

      const originalText = this.textContent;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';

      // Simulate loading then redirect
      setTimeout(() => {
        window.location.href = "blog-article.html";
      }, 500);
    });
  }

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
    toast.style.color = "var(--text-on-dark)";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "10000";
    toast.style.boxShadow = "var(--shadow-lg)";
    toast.style.transition = "all 0.3s ease";
    toast.style.fontSize = "0.95rem";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";

    // Set background color based on type
    if (type === "success") {
      toast.style.backgroundColor = "var(--primary-color)";
      toast.style.color = "var(--bg-card)";
    } else if (type === "info") {
      toast.style.backgroundColor = "var(--primary-color)";
      toast.style.color = "var(--text-primary)";
    } else if (type === "error") {
      toast.style.backgroundColor = "#FF6F61";
      toast.style.color = "var(--bg-card)";
    }

    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    }, 10);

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

  // Interactive animations to cards on hover
  const cards = document.querySelectorAll(
    ".categoryCard, .hobbyCard, .communityCard, .blogCard, .stepCard",
  );

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });

  console.log("Home page JavaScript loaded completely and successfully.");
});

// Additional script for better mobile menu behavior
window.addEventListener("resize", function () {
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");

  if (window.innerWidth > 1023) {
    if (navLinks && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
    }
    if (menuToggle) {
      const icon = menuToggle.querySelector("i");
      if (icon.classList.contains("fa-times")) {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    }
  }
});
