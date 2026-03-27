document.addEventListener("DOMContentLoaded", function () {
  // ===== MOBILE MENU TOGGLE =====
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

  // ===== SEARCH FUNCTIONALITY =====
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("categorySearch");

  function performSearch() {
    const query = searchInput ? searchInput.value.trim() : "";

    if (query) {
      showMessage(`Searching for "${query}"...`, "info");
      setTimeout(() => {
        const results = Math.floor(Math.random() * 20) + 5;
        showMessage(`Found ${results} results for "${query}"`, "success");
      }, 800);
    } else {
      showMessage("Please enter a search term", "error");
    }
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", performSearch);
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") performSearch();
    });
  }

  // ===== CATEGORY CARDS INTERACTION =====
  const categoryCards = document.querySelectorAll(".categoryCard");
  categoryCards.forEach((card) => {
    card.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") return;

      const category =
        this.getAttribute("data-category") ||
        this.querySelector("h3").textContent;
      showMessage(`Loading ${category} category...`, "info");

      // Add visual feedback
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);
    });

    // Add hover animation
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // ===== FILTER CARDS INTERACTION =====
  const filterCards = document.querySelectorAll(".filterCard");
  filterCards.forEach((card) => {
    card.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");
      showMessage(`Filtering by: ${filter}`, "info");

      // Visual feedback
      this.style.boxShadow = "0 10px 30px rgba(31, 42, 68, 0.2)";
      this.style.borderColor = "var(--primary-color)";

      // Reset other cards
      filterCards.forEach((c) => {
        if (c !== this) {
          c.style.boxShadow = "";
          c.style.borderColor = "";
        }
      });
    });
  });

  // ===== FEATURED CATEGORIES BUTTONS =====
  const exploreButtons = document.querySelectorAll(".exploreFeatured");
  exploreButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const category =
        this.closest(".featuredCard").querySelector("h3").textContent;
      showMessage(`Exploring ${category}...`, "info");
    });
  });

  // ===== COMPARISON TABLE BUTTONS =====
  const compareButtons = document.querySelectorAll(".compareBtn");
  compareButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const category =
        this.closest("tr").querySelector(".categoryName span").textContent;
      showMessage(`Added ${category} to comparison`, "info");

      // Button feedback
      const originalText = this.textContent;
      this.textContent = "Added ✓";
      this.disabled = true;
      this.style.opacity = "0.7";

      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
        this.style.opacity = "";
      }, 2000);
    });
  });

  // ===== LEARNING PATHS BUTTONS =====
  const pathButtons = document.querySelectorAll(".pathCard .btnSmall");
  pathButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const path = this.closest(".pathCard").querySelector("h3").textContent;
      showMessage(`Continuing ${path}...`, "info");
    });
  });

  // ===== RESOURCES TABS =====
  const resourceTabs = document.querySelectorAll(".resourceTab");
  resourceTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      // Update active tab
      resourceTabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      // Show corresponding content
      document.querySelectorAll(".resourceGrid").forEach((content) => {
        content.classList.remove("active");
      });
      document.getElementById(tabId + "Tab").classList.add("active");

      showMessage(`Showing ${tabId} resources`, "info");
    });
  });

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;

      if (email && validateEmail(email)) {
        showMessage("Thank you for subscribing!", "success");
        this.reset();
      } else {
        showMessage("Please enter a valid email", "error");
      }
    });
  }

  // ===== PROGRESS BAR ANIMATION =====
  const progressBars = document.querySelectorAll(".progressFill");

  // Animate progress bars when they come into view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressFill = entry.target;
          const width = progressFill.style.width;

          // Only animate if not already animated
          if (!progressFill.dataset.animated) {
            progressFill.style.width = "0%";

            setTimeout(() => {
              progressFill.style.transition = "width 1.2s ease-in-out";
              progressFill.style.width = width;
              progressFill.dataset.animated = "true";
            }, 200);
          }
        }
      });
    },
    { threshold: 0.3 },
  );

  progressBars.forEach((bar) => {
    observer.observe(bar);
  });

  // ===== HELPER FUNCTIONS =====
  function showMessage(message, type) {
    // Create toast element
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.textContent = message;

    // Style the toast
    toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: var(--border-radius);
            font-weight: 600;
            z-index: 10000;
            box-shadow: var(--shadow-lg);
            transition: all 0.3s ease;
            font-size: 0.95rem;
            max-width: 300px;
            word-wrap: break-word;
            background: ${
              type === "success"
                ? "var(--primary-color)"
                : type === "error"
                  ? "var(--accent-color)"
                  : "var(--secondary-color)"
            };
            color: ${type === "success" ? "var(--text-primary)" : "var(--text-on-dark)"};
        `;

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

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // ===== INITIAL ANIMATIONS =====
  // Animate stats cards on load
  setTimeout(() => {
    const statCards = document.querySelectorAll(".statCard");
    statCards.forEach((card, index) => {
      card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
    });
  }, 300);

  // Welcome message
  setTimeout(() => {
    showMessage("Welcome to Hobby Hive Categories!", "success");
  }, 1000);
});
