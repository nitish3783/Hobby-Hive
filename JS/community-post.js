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

  // Post Like Button
  const postLikeBtn = document.querySelector(".postActions .likeBtn");

  if (postLikeBtn) {
    postLikeBtn.addEventListener("click", function () {
      const icon = this.querySelector("i");
      const text = this.textContent;
      let count = parseInt(text.match(/\d+/)[0]) || 0;

      if (icon.classList.contains("far")) {
        // Like the post
        icon.classList.remove("far");
        icon.classList.add("fas");
        count++;
        this.innerHTML = `<i class="fas fa-heart"></i> Like (${count})`;
        showToast("Post liked!", "success");
      } else {
        // Unlike the post
        icon.classList.remove("fas");
        icon.classList.add("far");
        count--;
        this.innerHTML = `<i class="far fa-heart"></i> Like (${count})`;
        showToast("Post unliked", "info");
      }
    });
  }

  // Post Share Button
  const postShareBtn = document.querySelector(".postActions .shareBtn");

  if (postShareBtn) {
    postShareBtn.addEventListener("click", function () {
      const postTitle = document.querySelector(".postHeader h1").textContent;
      const postUrl = window.location.href;

      if (navigator.share) {
        // Use Web Share API if available
        navigator
          .share({
            title: postTitle,
            url: postUrl,
          })
          .then(() => showToast("Post shared successfully!", "success"))
          .catch((err) => console.log("Error sharing:", err));
      } else {
        // Fallback to clipboard
        navigator.clipboard
          .writeText(postUrl)
          .then(() => showToast("Post link copied to clipboard!", "success"))
          .catch((err) => {
            console.log("Clipboard error:", err);
            showToast("Could not copy link", "info");
          });
      }
    });
  }

  // Share Buttons in Sidebar
  const shareButtons = document.querySelectorAll(".shareBtnSmall");

  shareButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const platform = this.querySelector("i").className;
      const postUrl = window.location.href;
      const postTitle = document.querySelector(".postHeader h1").textContent;

      let shareUrl = "";

      if (platform.includes("facebook")) {
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
      } else if (platform.includes("twitter")) {
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(postTitle)}&url=${encodeURIComponent(postUrl)}`;
      } else if (platform.includes("pinterest")) {
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(postUrl)}&description=${encodeURIComponent(postTitle)}`;
      } else if (platform.includes("link")) {
        navigator.clipboard
          .writeText(postUrl)
          .then(() => showToast("Link copied to clipboard!", "success"))
          .catch((err) => {
            console.log("Clipboard error:", err);
            showToast("Could not copy link", "info");
          });
        return;
      }

      if (shareUrl) {
        window.open(shareUrl, "_blank", "width=600,height=400");
        showToast("Opening share dialog...", "info");
      }
    });
  });

  // Comment Like Buttons
  const commentLikeBtns = document.querySelectorAll(".commentActions .likeBtn");

  commentLikeBtns.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");
      const text = this.textContent;
      let count = parseInt(text) || 0;

      if (icon.classList.contains("far")) {
        // Like the comment
        icon.classList.remove("far");
        icon.classList.add("fas");
        count++;
        this.innerHTML = `<i class="fas fa-heart"></i> ${count}`;
        showToast("Comment liked!", "success");
      } else {
        // Unlike the comment
        icon.classList.remove("fas");
        icon.classList.add("far");
        count--;
        this.innerHTML = `<i class="far fa-heart"></i> ${count}`;
        showToast("Comment unliked", "info");
      }
    });
  });

  // Comment Reply Buttons
  const replyButtons = document.querySelectorAll(".commentActions .replyBtn");

  replyButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const comment = this.closest(".comment");
      const userName = comment.querySelector(".commentUser h4").textContent;
      const textarea = document.querySelector("#commentForm textarea");
      if (textarea) {
        textarea.value = `@${userName} `;
        textarea.focus();
        showToast(`Replying to ${userName}`, "info");
      }
    });
  });

  // Comment Form Submission
  const commentForm = document.getElementById("commentForm");

  if (commentForm) {
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const textarea = this.querySelector("textarea");
      const commentText = textarea.value.trim();

      if (!commentText) {
        showToast("Please enter a comment", "info");
        return;
      }

      // Create new comment element
      const commentsList = document.querySelector(".commentsList");
      const newComment = document.createElement("div");
      newComment.className = "comment";
      newComment.innerHTML = `
                <div class="commentHeader">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="You" class="commentAvatar">
                    <div class="commentUser">
                        <h4>You</h4>
                        <span>Just now</span>
                    </div>
                </div>
                <div class="commentContent">
                    <p>${commentText}</p>
                </div>
                <div class="commentActions">
                    <button class="likeBtn"><i class="far fa-heart"></i> 0</button>
                    <button class="replyBtn">Reply</button>
                </div>
            `;

      // Add event listeners to new comment buttons
      const newLikeBtn = newComment.querySelector(".likeBtn");
      const newReplyBtn = newComment.querySelector(".replyBtn");

      newLikeBtn.addEventListener("click", function () {
        const icon = this.querySelector("i");
        const text = this.textContent;
        let count = parseInt(text) || 0;

        if (icon.classList.contains("far")) {
          icon.classList.remove("far");
          icon.classList.add("fas");
          count++;
          this.innerHTML = `<i class="fas fa-heart"></i> ${count}`;
        } else {
          icon.classList.remove("fas");
          icon.classList.add("far");
          count--;
          this.innerHTML = `<i class="far fa-heart"></i> ${count}`;
        }
      });

      newReplyBtn.addEventListener("click", function () {
        const userName = "You";
        const textarea = document.querySelector("#commentForm textarea");
        if (textarea) {
          textarea.value = `@${userName} `;
          textarea.focus();
        }
      });

      // Add comment to top of list
      commentsList.prepend(newComment);

      // Clear form
      textarea.value = "";

      // Update comment count
      const commentsCount = document.querySelector(".commentsSection h2");
      const currentCount =
        parseInt(commentsCount.textContent.match(/\d+/)[0]) || 0;
      commentsCount.textContent = `Comments (${currentCount + 1})`;

      // Update post stats
      const postCommentCount = document.querySelector(
        ".postStats span:nth-child(2)",
      );
      const postCount =
        parseInt(postCommentCount.textContent.match(/\d+/)[0]) || 0;
      postCommentCount.innerHTML = `<i class="far fa-comment"></i> ${postCount + 1} comments`;

      showToast("Comment posted successfully!", "success");

      // Smooth scroll to new comment
      newComment.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  // Gallery Image Lightbox (simplified)
  const galleryImages = document.querySelectorAll(".galleryItem img");

  galleryImages.forEach((img) => {
    img.addEventListener("click", function () {
      const imgSrc = this.src;
      const imgAlt = this.alt;

      // Create lightbox overlay
      const lightbox = document.createElement("div");
      lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 3000;
                cursor: pointer;
            `;

      // Create image element
      const lightboxImg = document.createElement("img");
      lightboxImg.src = imgSrc;
      lightboxImg.alt = imgAlt;
      lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: var(--border-radius);
            `;

      // Add to lightbox
      lightbox.appendChild(lightboxImg);
      document.body.appendChild(lightbox);

      // Close lightbox on click
      lightbox.addEventListener("click", function () {
        document.body.removeChild(lightbox);
      });

      // Prevent click on image from closing
      lightboxImg.addEventListener("click", function (e) {
        e.stopPropagation();
      });

      // Close on Escape key
      document.addEventListener("keydown", function closeOnEscape(e) {
        if (e.key === "Escape" && document.body.contains(lightbox)) {
          document.body.removeChild(lightbox);
          document.removeEventListener("keydown", closeOnEscape);
        }
      });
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
      }
    });
  }

  // Toast Notification Function
  function showToast(message, type) {
    // Remove existing toast
    const existingToast = document.querySelector(".toast");
    if (existingToast) {
      existingToast.remove();
    }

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

    // Set background color based on type
    if (type === "success") {
      toast.style.backgroundColor = "var(--primary-color)";
      toast.style.color = "var(--text-primary)";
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
