document.addEventListener("DOMContentLoaded", function () {
  console.log("Explore page loaded successfully.");

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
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

    // Close menu when clicking on a link (for mobile)
    const navLinksItems = navLinks.querySelectorAll("a:not(.btnMobileAuth)");
    navLinksItems.forEach((link) => {
      link.addEventListener("click", function () {
        if (
          window.innerWidth <= 1023 &&
          navLinks.classList.contains("active")
        ) {
          navLinks.classList.remove("active");
          const icon = menuToggle.querySelector("i");
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      });
    });
  }

  // Helper function to parse learner count
  function parseLearners(text) {
    const match = text.match(/(\d+(?:\.\d+)?)(k?)/);
    if (match) {
      let num = parseFloat(match[1]);
      if (match[2] === "k") num *= 1000;
      return num;
    }
    return 0;
  }

  // Search Functionality
  const searchInput = document.getElementById("searchInput");
  const hobbyCards = document.querySelectorAll(".hobbyCard");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase().trim();

      hobbyCards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card
          .querySelector(".hobbyCategory")
          .textContent.toLowerCase();

        if (
          title.includes(searchTerm) ||
          description.includes(searchTerm) ||
          category.includes(searchTerm) ||
          searchTerm === ""
        ) {
          card.style.display = "flex";
          card.style.animation = "fadeInUp 0.5s ease-out";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // Category Filter
  const categoryFilter = document.getElementById("categoryFilter");

  if (categoryFilter) {
    categoryFilter.addEventListener("change", function () {
      const selectedCategory = this.value.toLowerCase();

      hobbyCards.forEach((card) => {
        const cardCategory = card
          .querySelector(".hobbyCategory")
          .textContent.toLowerCase();

        if (
          selectedCategory === "all" ||
          cardCategory.includes(selectedCategory)
        ) {
          card.style.display = "flex";
          card.style.animation = "fadeInUp 0.5s ease-out";
        } else {
          card.style.display = "none";
        }
      });

      showToast(`Filtered by ${this.options[this.selectedIndex].text}`, "info");
    });
  }

  // Sort Filter
  const sortFilter = document.getElementById("sortFilter");

  if (sortFilter) {
    sortFilter.addEventListener("change", function () {
      const sortBy = this.value;
      const cardsArray = Array.from(hobbyCards);
      const hobbyGridContainer = document.querySelector(".hobbyGrid");

      // Clear current grid
      hobbyCards.forEach((card) => hobbyGridContainer.removeChild(card));

      // Sort based on selected option
      if (sortBy === "popular") {
        cardsArray.sort((a, b) => {
          const learnersA = parseLearners(
            a.querySelector(".learnerCount").textContent,
          );
          const learnersB = parseLearners(
            b.querySelector(".learnerCount").textContent,
          );
          return learnersB - learnersA;
        });
      } else if (sortBy === "easy") {
        cardsArray.sort((a, b) => {
          const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
          const diffA = a
            .querySelector(".difficulty")
            .textContent.toLowerCase();
          const diffB = b
            .querySelector(".difficulty")
            .textContent.toLowerCase();
          return difficultyOrder[diffA] - difficultyOrder[diffB];
        });
      } else if (sortBy === "trending") {
        cardsArray.sort(() => Math.random() - 0.5);
      }

      // Add sorted cards back to grid
      cardsArray.forEach((card, index) => {
        card.style.animationDelay = `${(index + 1) * 0.1}s`;
        hobbyGridContainer.appendChild(card);
      });

      showToast(`Sorted by ${this.options[this.selectedIndex].text}`, "info");
    });
  }

  // Tab Filtering
  const tabBtns = document.querySelectorAll(".tabBtn");
  if (tabBtns.length > 0) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        tabBtns.forEach((b) => b.classList.remove("active"));

        // Add active class to clicked button
        this.classList.add("active");

        const category = this.dataset.category;

        hobbyCards.forEach((card) => {
          const cardCategory = card.dataset.category;

          if (category === "all" || cardCategory.includes(category)) {
            card.style.display = "flex";
            card.style.animation = "fadeInUp 0.5s ease-out";
          } else {
            card.style.display = "none";
          }
        });

        showToast(`Showing ${this.textContent} hobbies`, "info");
      });
    });
  }

  // Add to Favorites
  const favoriteButtons = document.querySelectorAll(".addToFav");
  let favorites = JSON.parse(localStorage.getItem("hobbyHiveFavorites")) || [];

  // Update favorite button states based on localStorage
  favoriteButtons.forEach((button) => {
    const hobbyId = button.getAttribute("data-id");

    if (favorites.includes(hobbyId)) {
      button.classList.add("favorited");
      button.innerHTML = '<i class="fas fa-heart"></i> Saved';
    }

    button.addEventListener("click", function () {
      const hobbyId = this.getAttribute("data-id");
      const hobbyTitle = this.getAttribute("data-title");

      if (favorites.includes(hobbyId)) {
        // Remove from favorites
        const index = favorites.indexOf(hobbyId);
        favorites.splice(index, 1);
        this.classList.remove("favorited");
        this.innerHTML = '<i class="far fa-heart"></i> Save';

        showToast(`Removed "${hobbyTitle}" from saved items`, "info");
      } else {
        // Add to favorites
        favorites.push(hobbyId);
        this.classList.add("favorited");
        this.innerHTML = '<i class="fas fa-heart"></i> Saved';

        showToast(`Added "${hobbyTitle}" to saved items!`, "success");
      }

      // Save to localStorage
      localStorage.setItem("hobbyHiveFavorites", JSON.stringify(favorites));
    });
  });

  // Pagination
  const paginationButtons = document.querySelectorAll(".paginationBtn");

  paginationButtons.forEach((button) => {
    button.addEventListener("click", function () {
      if (!this.disabled) {
        if (this.textContent.includes("Next")) {
          showToast("Loading next page...", "info");

          setTimeout(() => {
            showToast("Next page loaded", "success");
          }, 800);
        } else if (this.textContent.includes("Previous")) {
          showToast("Loading previous page...", "info");

          setTimeout(() => {
            showToast("Previous page loaded", "success");
          }, 800);
        }
      }
    });
  });

  // Category Card Hover Effects
  const categoryCards = document.querySelectorAll(".categoryCard");
  categoryCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Trending Chart Animation
  const chartBars = document.querySelectorAll(".chartBar");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const height = bar.style.height;
          bar.style.height = "0%";

          setTimeout(() => {
            bar.style.transition = "height 1.5s ease";
            bar.style.height = height;
          }, 300);

          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 },
  );

  chartBars.forEach((bar) => {
    observer.observe(bar);
  });

  // Chart Filter
  const chartFilter = document.querySelector(".chartFilter");
  if (chartFilter) {
    chartFilter.addEventListener("change", function () {
      showToast(`Updating chart for ${this.value}`, "info");
    });
  }

  // Expert Card Hover Effects
  const expertCards = document.querySelectorAll(".expertCard");
  expertCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Event Registration
  const eventButtons = document.querySelectorAll(".eventCard .btnSmall");
  eventButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const eventTitle =
        this.closest(".eventCard").querySelector("h3").textContent;
      const eventType =
        this.closest(".eventCard").querySelector(".eventType").textContent;

      showToast(`Registering for "${eventTitle}"...`, "info");

      // Simulate registration process
      setTimeout(() => {
        showToast(
          `Successfully registered for ${eventType.toLowerCase()}!`,
          "success",
        );
        this.textContent = "Registered";
        this.disabled = true;
        this.style.opacity = "0.7";
      }, 1000);
    });
  });

  // CTA Button Animation
  const ctaButtons = document.querySelectorAll(".ctaButtons a");
  ctaButtons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px) scale(1.05)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Newsletter Form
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

  // Testimonial Slider Functionality
  const testimonialPrev = document.getElementById("testimonialPrev");
  const testimonialNext = document.getElementById("testimonialNext");
  const testimonialDots = document.querySelectorAll(".dot");
  const testimonialCards = document.querySelectorAll(".testimonialCard");
  let currentTestimonial = 0;

  function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
      card.classList.remove("active");
      if (i === index) {
        card.classList.add("active");
      }
    });
    testimonialDots.forEach((dot, i) => {
      dot.classList.remove("active");
      if (i === index) {
        dot.classList.add("active");
      }
    });
  }

  if (testimonialPrev) {
    testimonialPrev.addEventListener("click", () => {
      currentTestimonial =
        (currentTestimonial - 1 + testimonialCards.length) %
        testimonialCards.length;
      showTestimonial(currentTestimonial);
    });
  }

  if (testimonialNext) {
    testimonialNext.addEventListener("click", () => {
      currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(currentTestimonial);
    });
  }

  testimonialDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentTestimonial = index;
      showTestimonial(currentTestimonial);
    });
  });

  // Auto slide every 5 seconds
  let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
  }, 5000);

  // Pause auto-slide on hover
  const testimonialsSlider = document.querySelector(".testimonialsSlider");
  if (testimonialsSlider) {
    testimonialsSlider.addEventListener("mouseenter", () => {
      clearInterval(testimonialInterval);
    });

    testimonialsSlider.addEventListener("mouseleave", () => {
      testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
      }, 5000);
    });
  }

  // Toast Notification Function
  function showToast(message, type) {
    // Remove existing toasts
    document.querySelectorAll(".toast").forEach((toast) => {
      toast.remove();
    });

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    // Add to page
    document.body.appendChild(toast);

    // Remove after 4 seconds
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 4000);
  }

  // Initialize animations on page load
  function initializeAnimations() {
    // Animate hero stats
    // The heroStats block has been removed


    // Animate process steps
    const processSteps = document.querySelectorAll(".processStep");
    processSteps.forEach((step, index) => {
      setTimeout(() => {
        step.style.animation = "fadeInUp 0.6s ease-out forwards";
        step.style.opacity = "0";
        step.style.transform = "translateY(20px)";
      }, index * 300);
    });
  }

  // Call initialization after page load
  setTimeout(initializeAnimations, 500);

  console.log("Enhanced Explore page JavaScript loaded successfully.");
});
