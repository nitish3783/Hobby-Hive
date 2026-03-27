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

  // ===== NEW: LEADERBOARD TABS =====
  const leaderboardTabs = document.querySelectorAll(".leaderboardTab");
  if (leaderboardTabs.length > 0) {
    leaderboardTabs.forEach((tab) => {
      tab.addEventListener("click", function () {
        const tabName = this.getAttribute("data-tab");

        // Remove active class from all tabs
        leaderboardTabs.forEach((t) => t.classList.remove("active"));

        // Add active class to clicked tab
        this.classList.add("active");

        // Show toast notification
        showToast(`Showing ${tabName} leaderboard`, "info");
      });
    });
  }

  // ===== NEW: PROJECTS CAROUSEL =====
  const carouselPrev = document.querySelector(".carouselPrev");
  const carouselNext = document.querySelector(".carouselNext");
  const carouselTrack = document.querySelector(".carouselTrack");
  const carouselIndicators = document.querySelectorAll(".indicator");
  const projectSlides = document.querySelectorAll(".projectSlide");

  if (carouselTrack && projectSlides.length > 0) {
    let currentSlide = 0;
    const totalSlides = projectSlides.length;

    // Initialize carousel
    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      // Update active slide
      projectSlides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
      });

      // Update indicators
      carouselIndicators.forEach((indicator, index) => {
        indicator.classList.toggle("active", index === currentSlide);
      });
    }

    // Next button
    if (carouselNext) {
      carouselNext.addEventListener("click", function () {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
      });
    }

    // Previous button
    if (carouselPrev) {
      carouselPrev.addEventListener("click", function () {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
      });
    }

    // Indicators
    carouselIndicators.forEach((indicator, index) => {
      indicator.addEventListener("click", function () {
        currentSlide = index;
        updateCarousel();
      });
    });

    // Auto-advance carousel
    let carouselInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    }, 5000);

    // Pause on hover
    const carouselContainer = document.querySelector(".carouselContainer");
    if (carouselContainer) {
      carouselContainer.addEventListener("mouseenter", function () {
        clearInterval(carouselInterval);
      });

      carouselContainer.addEventListener("mouseleave", function () {
        carouselInterval = setInterval(() => {
          currentSlide = (currentSlide + 1) % totalSlides;
          updateCarousel();
        }, 5000);
      });
    }
  }

  // ===== NEW: LIVE ACTIVITY FEED =====
  const refreshActivityBtn = document.getElementById("refreshActivity");
  const joinActivityBtn = document.getElementById("joinActivity");

  if (refreshActivityBtn) {
    refreshActivityBtn.addEventListener("click", function () {
      // Simulate refreshing activity
      this.querySelector("i").classList.add("fa-spin");
      showToast("Refreshing activity feed...", "info");

      setTimeout(() => {
        this.querySelector("i").classList.remove("fa-spin");
        showToast("Activity feed updated!", "success");

        // Add a new activity item (simulated)
        const activityFeed = document.querySelector(".activityFeed");
        if (activityFeed) {
          const newActivity = document.createElement("div");
          newActivity.className = "activityItem";
          newActivity.innerHTML = `
                        <div class="activityAvatar">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="User">
                            <span class="activityStatus online"></span>
                        </div>
                        <div class="activityContent">
                            <h4>New Member <span class="activityTime">just now</span></h4>
                            <p>Just joined the community and started exploring photography tutorials</p>
                            <div class="activityActions">
                                <button class="activityBtn"><i class="far fa-heart"></i> Welcome</button>
                                <button class="activityBtn"><i class="fas fa-user-plus"></i> Follow</button>
                            </div>
                        </div>
                    `;

          // Add at the top
          activityFeed.insertBefore(newActivity, activityFeed.firstChild);

          // Remove the last item if there are more than 4
          if (activityFeed.children.length > 4) {
            activityFeed.removeChild(activityFeed.lastChild);
          }
        }
      }, 1000);
    });
  }

  if (joinActivityBtn) {
    joinActivityBtn.addEventListener("click", function () {
      showToast("Opening activity share form...", "info");
      // In a real app, this would open a modal or form
      setTimeout(() => {
        showToast("Share your activity with the community!", "success");
      }, 500);
    });
  }

  // Activity buttons
  const activityBtns = document.querySelectorAll(".activityBtn");
  activityBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const action = this.textContent.trim();
      showToast(`${action} activity`, "info");
    });
  });

  // ===== NEW: SKILL EXCHANGE HUB =====
  const skillCategories = document.querySelectorAll(".skillCategory");
  const skillCards = document.querySelectorAll(".skillCard");

  if (skillCategories.length > 0 && skillCards.length > 0) {
    skillCategories.forEach((category) => {
      category.addEventListener("click", function () {
        const categoryType = this.getAttribute("data-category");

        // Update active category
        skillCategories.forEach((cat) => cat.classList.remove("active"));
        this.classList.add("active");

        // Filter skill cards
        skillCards.forEach((card) => {
          if (categoryType === "all") {
            card.style.display = "flex";
          } else {
            const cardType = card.getAttribute("data-type");
            card.style.display = cardType === categoryType ? "flex" : "none";
          }
        });

        showToast(
          `Showing ${categoryType === "all" ? "all skills" : categoryType + " skills"}`,
          "info",
        );
      });
    });
  }

  // Skill contact buttons
  const skillContactBtns = document.querySelectorAll(".skillContactBtn");
  skillContactBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const skillTitle =
        this.closest(".skillCard").querySelector("h3").textContent;
      showToast(`Contacting member about "${skillTitle}"...`, "info");

      // Simulate sending message
      setTimeout(() => {
        showToast(`Message sent! You'll hear back soon.`, "success");
        this.textContent = "Message Sent";
        this.disabled = true;
        this.style.opacity = "0.7";
      }, 1500);
    });
  });

  // ===== NEW: ADD SKILL MODAL =====
  const addSkillBtn = document.getElementById("addSkillBtn");
  const skillModal = document.getElementById("skillModal");
  const closeSkillModal = document.getElementById("closeSkillModal");

  if (addSkillBtn && skillModal && closeSkillModal) {
    // Open modal
    addSkillBtn.addEventListener("click", function () {
      skillModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    // Close modal
    closeSkillModal.addEventListener("click", function () {
      skillModal.classList.remove("active");
      document.body.style.overflow = "";
    });

    // Close modal when clicking outside
    skillModal.addEventListener("click", function (event) {
      if (event.target === skillModal) {
        skillModal.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  // Skill form submission
  const skillForm = document.getElementById("skillForm");
  if (skillForm) {
    skillForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const skillType = document.querySelector(
        'input[name="skillType"]:checked',
      ).value;
      const skillTitle = document.getElementById("skillTitle").value;
      const skillDescription =
        document.getElementById("skillDescription").value;
      const skillCategory = document.getElementById("skillCategory").value;

      // Validate form
      if (!skillTitle || !skillDescription || !skillCategory) {
        showToast("Please fill in all required fields", "error");
        return;
      }

      // Show success message
      showToast(
        `Skill listing added successfully! Others can now contact you about ${skillTitle}`,
        "success",
      );

      // Reset form
      this.reset();

      // Close modal
      if (skillModal) {
        skillModal.classList.remove("active");
        document.body.style.overflow = "";
      }

      // In a real application, you would send the data to a server here
      console.log("New Skill Listing:", {
        type: skillType,
        title: skillTitle,
        description: skillDescription,
        category: skillCategory,
      });
    });
  }

  // ===== ORIGINAL FUNCTIONALITY =====

  // Community Filter Buttons
  const communityFilters = document.querySelectorAll(".communityFilter");
  const communityCards = document.querySelectorAll(".communityCard");

  communityFilters.forEach((filter) => {
    filter.addEventListener("click", function () {
      // Remove active class from all filters
      communityFilters.forEach((f) => f.classList.remove("active"));

      // Add active class to clicked filter
      this.classList.add("active");

      const filterType = this.textContent.toLowerCase();

      // Filter community cards
      communityCards.forEach((card) => {
        const tags = Array.from(card.querySelectorAll(".postTag")).map((tag) =>
          tag.textContent.toLowerCase(),
        );
        const content = card.textContent.toLowerCase();

        let showCard = false;

        if (filterType === "recent posts") {
          showCard = true;
        } else if (filterType === "popular") {
          const likeCount =
            parseInt(
              card.querySelector(".likeBtn").textContent.replace(/[^0-9]/g, ""),
            ) || 0;
          showCard = likeCount > 40;
        } else if (filterType === "events") {
          showCard = tags.includes("events") || tags.includes("workshop");
        } else if (filterType === "tutorials") {
          showCard = tags.includes("tutorial");
        } else if (filterType === "questions") {
          showCard =
            tags.includes("help") ||
            tags.includes("beginner") ||
            content.includes("?");
        } else {
          showCard = tags.includes(filterType) || content.includes(filterType);
        }

        card.style.display = showCard ? "flex" : "none";
      });
    });
  });

  // Add Post Modal
  const addPostBtn = document.getElementById("addPostBtn");
  const postModal = document.getElementById("postModal");
  const closeModal = document.getElementById("closeModal");

  if (addPostBtn && postModal && closeModal) {
    // Open modal
    addPostBtn.addEventListener("click", function () {
      postModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    // Close modal
    closeModal.addEventListener("click", function () {
      postModal.classList.remove("active");
      document.body.style.overflow = "";
    });

    // Close modal when clicking outside
    postModal.addEventListener("click", function (event) {
      if (event.target === postModal) {
        postModal.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  // Post Form Submission
  const postForm = document.getElementById("postForm");
  const postImageInput = document.getElementById("postImage");
  const fileNameSpan = document.getElementById("fileName");

  if (postForm) {
    // File input display
    if (postImageInput && fileNameSpan) {
      postImageInput.addEventListener("change", function () {
        if (this.files.length > 0) {
          fileNameSpan.textContent = this.files[0].name;
        } else {
          fileNameSpan.textContent = "No file chosen";
        }
      });
    }

    // Form submission
    postForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const postTitle = document.getElementById("postTitle").value;
      const postContent = document.getElementById("postContent").value;
      const postTags = document.getElementById("postTags").value;

      // Validate form
      if (!postTitle.trim() || !postContent.trim()) {
        showToast("Please fill in all required fields", "error");
        return;
      }

      // Show success message
      showToast("Post published successfully!", "success");

      // Reset form
      this.reset();
      if (fileNameSpan) {
        fileNameSpan.textContent = "No file chosen";
      }

      // Close modal
      if (postModal) {
        postModal.classList.remove("active");
        document.body.style.overflow = "";
      }

      console.log("New Post:", {
        title: postTitle,
        content: postContent,
        tags: postTags,
        image: postImageInput?.files[0]?.name || null,
      });
    });
  }

  // Like Button Functionality
  const likeButtons = document.querySelectorAll(".likeBtn");

  likeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");
      let count = parseInt(this.textContent.replace(/[^0-9]/g, "")) || 0;

      if (icon.classList.contains("far")) {
        icon.classList.remove("far");
        icon.classList.add("fas");
        count++;
        this.style.color = "var(--accent-color)";
        this.innerHTML = `<i class="fas fa-heart"></i> ${count}`;
        showToast("Post liked!", "success");
      } else {
        icon.classList.remove("fas");
        icon.classList.add("far");
        count--;
        this.style.color = "";
        this.innerHTML = `<i class="far fa-heart"></i> ${count}`;
        showToast("Post unliked", "info");
      }
    });
  });

  // Comment Button Functionality
  const commentButtons = document.querySelectorAll(".commentBtn");

  commentButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const postTitle =
        this.closest(".communityCard").querySelector("h3").textContent;
      showToast(`Opening comments for "${postTitle}"`, "info");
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

  // Event Registration Buttons
  const eventRegisterButtons = document.querySelectorAll(
    ".eventCard .btnSmall",
  );

  eventRegisterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const eventTitle =
        this.closest(".eventCard").querySelector("h3").textContent;
      showToast(
        `Registered for "${eventTitle}"! Check your email for details.`,
        "success",
      );
      this.textContent = "Registered";
      this.disabled = true;
      this.style.opacity = "0.7";
    });
  });

  // Newsletter Form
  const newsletterForm = document.querySelector(".newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;

      if (email) {
        showToast("Thank you for subscribing to our newsletter!", "success");
        this.reset();
      } else {
        showToast("Please enter a valid email address", "error");
      }
    });
  }

  // Leaderboard follow buttons
  const followButtons = document.querySelectorAll(".followBtn");
  followButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const userName =
        this.closest(".leaderboardItem").querySelector("h4").textContent;
      if (this.textContent === "Follow") {
        this.textContent = "Following";
        this.style.background = "var(--accent-color)";
        this.style.color = "white";
        showToast(`Now following ${userName}`, "success");
      } else {
        this.textContent = "Follow";
        this.style.background = "";
        this.style.color = "";
        showToast(`Unfollowed ${userName}`, "info");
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
      toast.style.backgroundColor = "var(--primary-color)";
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
