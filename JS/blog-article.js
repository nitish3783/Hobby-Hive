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

  // Share Buttons Functionality
  const shareButtons = document.querySelectorAll(".shareBtn, .shareBtnSmall");

  shareButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const url = window.location.href;
      const title = document.title;

      if (this.querySelector(".fab.fa-facebook")) {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        window.open(facebookUrl, "_blank", "width=600,height=400");
        showToast("Shared on Facebook!", "success");
      } else if (this.querySelector(".fab.fa-twitter")) {
        const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        window.open(twitterUrl, "_blank", "width=600,height=400");
        showToast("Shared on Twitter!", "success");
      } else if (this.querySelector(".fab.fa-linkedin")) {
        const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        window.open(linkedinUrl, "_blank", "width=600,height=400");
        showToast("Shared on LinkedIn!", "success");
      } else if (this.querySelector(".fab.fa-pinterest")) {
        const imageUrl =
          document.querySelector(".featuredImageSection img")?.src || "";
        const pinterestUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(imageUrl)}&description=${encodeURIComponent(title)}`;
        window.open(pinterestUrl, "_blank", "width=600,height=400");
        showToast("Shared on Pinterest!", "success");
      } else if (this.querySelector(".fas.fa-link")) {
        navigator.clipboard
          .writeText(url)
          .then(() => {
            showToast("Link copied to clipboard!", "success");
          })
          .catch(() => {
            showToast("Failed to copy link", "error");
          });
      }
    });
  });

  // Comment Form Submission
  const blogCommentForm = document.getElementById("blogCommentForm");

  if (blogCommentForm) {
    blogCommentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const commentText = this.querySelector(".formTextarea").value;

      // Validate form
      if (!commentText.trim()) {
        showToast("Please write a comment before submitting", "error");
        return;
      }

      // Show success message
      showToast("Comment posted successfully!", "success");

      // Reset form
      this.reset();

      console.log("New Comment:", {
        content: commentText,
        postId: window.location.pathname,
      });
    });
  }

  // Comment Like Buttons
  const commentLikeButtons = document.querySelectorAll(".comment .likeBtn");

  commentLikeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");
      let count = parseInt(this.textContent.replace(/[^0-9]/g, "")) || 0;

      if (icon.classList.contains("far")) {
        // Like the comment
        icon.classList.remove("far");
        icon.classList.add("fas");
        count++;
        this.style.color = "var(--accent-color)";
        this.innerHTML = `<i class="fas fa-heart"></i> ${count}`;
        showToast("Comment liked!", "success");
      } else {
        // Unlike the comment
        icon.classList.remove("fas");
        icon.classList.add("far");
        count--;
        this.style.color = "";
        this.innerHTML = `<i class="far fa-heart"></i> ${count}`;
        showToast("Comment unliked", "info");
      }
    });
  });

  // Comment Reply Buttons
  const replyButtons = document.querySelectorAll(".replyBtn");

  replyButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const commentUser =
        this.closest(".comment").querySelector(".commentUser h4").textContent;
      showToast(`Replying to ${commentUser}...`, "info");
    });
  });

  // Newsletter Forms
  const newsletterForms = document.querySelectorAll(
    ".sidebarNewsletter, .newsletterForm",
  );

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

  // Reading Progress Indicator
  const readingProgress = document.createElement("div");
  readingProgress.style.position = "fixed";
  readingProgress.style.top = "0";
  readingProgress.style.left = "0";
  readingProgress.style.width = "0%";
  readingProgress.style.height = "4px";
  readingProgress.style.backgroundColor = "var(--primary-color)";
  readingProgress.style.zIndex = "10000";
  readingProgress.style.transition = "width 0.3s ease";
  document.body.appendChild(readingProgress);

  function updateReadingProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    readingProgress.style.width = scrollPercent + "%";
  }

  window.addEventListener("scroll", updateReadingProgress);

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
