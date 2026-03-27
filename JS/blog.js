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

  // Blog Search Functionality
  const blogSearch = document.getElementById("blogSearch");
  const blogCards = document.querySelectorAll(".blogCard");
  const featuredPost = document.querySelector(".featuredPost");

  if (blogSearch && blogCards.length > 0) {
    blogSearch.addEventListener(
      "input",
      debounce(function () {
        const searchTerm = this.value.toLowerCase().trim();

        blogCards.forEach((card) => {
          const title = card.querySelector("h3").textContent.toLowerCase();
          const description = card.querySelector("p").textContent.toLowerCase();
          const category = card
            .querySelector(".blogCategory")
            .textContent.toLowerCase();

          if (
            title.includes(searchTerm) ||
            description.includes(searchTerm) ||
            category.includes(searchTerm) ||
            searchTerm === ""
          ) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });

        // search in featured post
        if (featuredPost && searchTerm !== "") {
          const featuredTitle = featuredPost
            .querySelector("h2")
            .textContent.toLowerCase();
          const featuredDesc = featuredPost
            .querySelector("p")
            .textContent.toLowerCase();

          if (
            featuredTitle.includes(searchTerm) ||
            featuredDesc.includes(searchTerm)
          ) {
            featuredPost.style.display = "grid";
          } else {
            featuredPost.style.display = "none";
          }
        } else if (featuredPost) {
          featuredPost.style.display = "grid";
        }
      }, 300),
    );
  }

  // Debounce function for search
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Blog Filter Buttons
  const blogFilters = document.querySelectorAll(".blogFilter");

  blogFilters.forEach((filter) => {
    filter.addEventListener("click", function () {
      // Remove active class from all filters
      blogFilters.forEach((f) => f.classList.remove("active"));

      // Add active class to clicked filter
      this.classList.add("active");

      const filterType = this.textContent.toLowerCase();

      if (filterType === "all topics") {
        // Show all blog cards
        blogCards.forEach((card) => {
          card.style.display = "flex";
        });
        if (featuredPost) featuredPost.style.display = "grid";
      } else {
        // Filter blog cards
        blogCards.forEach((card) => {
          const category = card
            .querySelector(".blogCategory")
            .textContent.toLowerCase();

          if (category.includes(filterType)) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });

        // Filter featured post
        if (featuredPost) {
          const featuredText = featuredPost.textContent.toLowerCase();
          if (featuredText.includes(filterType)) {
            featuredPost.style.display = "grid";
          } else {
            featuredPost.style.display = "none";
          }
        }
      }
    });
  });

  // Sort Posts Functionality
  const sortSelect = document.getElementById("sortPosts");
  const blogGrid = document.getElementById("blogGrid");

  if (sortSelect && blogGrid) {
    sortSelect.addEventListener("change", function () {
      const sortBy = this.value;
      const cards = Array.from(blogGrid.querySelectorAll(".blogCard"));

      cards.sort((a, b) => {
        switch (sortBy) {
          case "newest":
            const dateA = new Date(a.querySelector(".blogDate").textContent);
            const dateB = new Date(b.querySelector(".blogDate").textContent);
            return dateB - dateA;

          case "oldest":
            const dateA2 = new Date(a.querySelector(".blogDate").textContent);
            const dateB2 = new Date(b.querySelector(".blogDate").textContent);
            return dateA2 - dateB2;

          case "popular":
            const viewsA =
              parseInt(
                a.querySelector(".cardStats span:first-child").textContent,
              ) || 0;
            const viewsB =
              parseInt(
                b.querySelector(".cardStats span:first-child").textContent,
              ) || 0;
            return viewsB - viewsA;

          case "az":
            const titleA = a.querySelector("h3").textContent.toLowerCase();
            const titleB = b.querySelector("h3").textContent.toLowerCase();
            return titleA.localeCompare(titleB);

          default:
            return 0;
        }
      });

      // Reorder cards
      cards.forEach((card) => blogGrid.appendChild(card));

      showToast(
        `Sorted by ${this.options[this.selectedIndex].text}`,
        "success",
      );
    });
  }

  // View Toggle (Grid/List)
  const viewButtons = document.querySelectorAll(".viewBtn");

  viewButtons.forEach((button) => {
    button.addEventListener("click", function () {
      viewButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const viewType = this.getAttribute("data-view");
      blogGrid.className =
        viewType === "list" ? "blogGrid listView" : "blogGrid";
    });
  });

  // Save for Later Button
  const saveButtons = document.querySelectorAll(".saveBtn");

  saveButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const isSaved = this.classList.contains("active");
      const icon = this.querySelector("i");

      if (isSaved) {
        this.classList.remove("active");
        icon.classList.remove("fas");
        icon.classList.add("far");
        showToast("Removed from saved articles", "info");
      } else {
        this.classList.add("active");
        icon.classList.remove("far");
        icon.classList.add("fas");
        showToast("Saved for later reading", "success");
      }
    });
  });

  // Newsletter Form
  const newsletterForms = document.querySelectorAll(".newsletterForm");

  newsletterForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value;

      if (email && validateEmail(email)) {
        showToast("Thank you for subscribing to our newsletter!", "success");
        emailInput.value = "";
      } else {
        showToast("Please enter a valid email address", "error");
      }
    });
  });

  // Email validation
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Pagination
  const paginationButtons = document.querySelectorAll(".paginationBtn");

  paginationButtons.forEach((button) => {
    button.addEventListener("click", function () {
      if (!this.disabled) {
        showToast("Loading page...", "info");
      }
    });
  });

  // Download Resource Buttons
  const resourceButtons = document.querySelectorAll(".resourceDownload");

  resourceButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("Download started...", "success");
    });
  });

  // Toast Notification Function (simplified)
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
      toast.style.color = "var(--text-primary)";
    } else if (type === "info") {
      toast.style.backgroundColor = "var(--primary-color)";
      toast.style.color = "var(--text-primary)";
    } else if (type === "error") {
      toast.style.backgroundColor = "#FF6F61";
      toast.style.color = "var(--bg-card)";
    }

    // Add to page
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    }, 10);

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

  console.log("Blog page JavaScript loaded successfully.");
});
