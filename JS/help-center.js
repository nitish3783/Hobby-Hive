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
  const helpSearchBtn = document.getElementById("helpSearchBtn");
  const helpSearchInput = document.getElementById("helpSearch");
  const faqSearchBtn = document.getElementById("faqSearchBtn");
  const faqSearchInput = document.getElementById("faqSearch");

  function performHelpSearch(query, type) {
    if (!query.trim()) {
      showMessage(`Please enter a search term`, "error");
      return;
    }

    showMessage(`Searching ${type} for "${query}"...`, "info");

    // Simulate search delay
    setTimeout(() => {
      const results = Math.floor(Math.random() * 15) + 3;
      showMessage(`Found ${results} results for "${query}"`, "success");
    }, 800);
  }

  // Main search
  if (helpSearchBtn && helpSearchInput) {
    helpSearchBtn.addEventListener("click", () => {
      performHelpSearch(helpSearchInput.value, "help articles");
    });

    helpSearchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performHelpSearch(this.value, "help articles");
      }
    });
  }

  // FAQ search
  if (faqSearchBtn && faqSearchInput) {
    faqSearchBtn.addEventListener("click", () => {
      performHelpSearch(faqSearchInput.value, "FAQs");
    });

    faqSearchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performHelpSearch(this.value, "FAQs");
      }
    });
  }

  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll(".faqItem");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faqQuestion");

    question.addEventListener("click", function () {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
        }
      });

      item.classList.toggle("active");

      if (item.classList.contains("active")) {
        item.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // ===== HELP CATEGORY BUTTONS =====
  const viewCategoryButtons = document.querySelectorAll(".viewCategory");

  viewCategoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const category =
        this.closest(".helpCategoryCard").querySelector("h3").textContent;
      showMessage(`Loading articles for ${category}...`, "info");

      // Button feedback
      const originalText = this.textContent;
      this.textContent = "Loading...";
      this.disabled = true;

      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
        showMessage(`Displaying articles for ${category}`, "success");
      }, 1000);
    });
  });

  // ===== ARTICLE BUTTONS =====
  const readArticleButtons = document.querySelectorAll(".readArticle");

  readArticleButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const article =
        this.closest(".articleCard").querySelector("h3").textContent;
      showMessage(`Opening article: ${article}`, "info");

      setTimeout(() => {
        showMessage(`Article loaded successfully`, "success");
      }, 800);
    });
  });

  // ===== SORT ARTICLES BUTTON =====
  const sortArticlesBtn = document.getElementById("sortArticles");
  if (sortArticlesBtn) {
    sortArticlesBtn.addEventListener("click", function () {
      const sortTypes = ["Popularity", "Recent", "Helpful"];
      let currentIndex = 0;

      // Find current sort type
      const currentText = this.innerHTML;
      sortTypes.forEach((type, index) => {
        if (currentText.includes(type)) {
          currentIndex = index;
        }
      });

      // Cycle to next sort type
      const nextIndex = (currentIndex + 1) % sortTypes.length;
      const nextType = sortTypes[nextIndex];

      this.innerHTML = `<i class="fas fa-sort"></i> Sort by ${nextType}`;
      showMessage(`Articles sorted by ${nextType.toLowerCase()}`, "info");
    });
  }

  // ===== CONTACT OPTIONS =====
  const startChatBtn = document.querySelector(".startChat");
  const sendEmailBtn = document.querySelector(".sendEmail");
  const callSupportBtn = document.querySelector(".callSupport");

  if (startChatBtn) {
    startChatBtn.addEventListener("click", function () {
      showMessage("Opening live chat...", "info");
      openChatWidget();
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", function () {
      showMessage("Opening email composer...", "info");

      // Simulate email opening
      setTimeout(() => {
        showMessage("Email ready to send to support@hobbyhive.com", "success");
      }, 500);
    });
  }

  if (callSupportBtn) {
    callSupportBtn.addEventListener("click", function () {
      showMessage("Dialing support: +1 (555) 123-4567", "info");
    });
  }

  // ===== SUPPORT FORM =====
  const supportForm = document.getElementById("supportForm");
  if (supportForm) {
    supportForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById("supportName").value;
      const email = document.getElementById("supportEmail").value;
      const category = document.getElementById("supportCategory").value;
      const message = document.getElementById("supportMessage").value;

      // Validate
      if (!name || !email || !category || !message) {
        showMessage("Please fill in all fields", "error");
        return;
      }

      if (!validateEmail(email)) {
        showMessage("Please enter a valid email address", "error");
        return;
      }

      // Show loading
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Submitting...';
      submitBtn.disabled = true;

      // Simulate submission
      setTimeout(() => {
        showMessage(
          "Support ticket submitted successfully! Ticket #" +
            Math.floor(Math.random() * 10000),
          "success",
        );

        // Reset form
        this.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Open chat widget for follow-up
        setTimeout(() => {
          openChatWidget();
          showMessage("A support agent will contact you shortly", "info");
        }, 1000);
      }, 1500);
    });
  }

  // ===== COMMUNITY FORUM BUTTONS =====
  const viewTopicButtons = document.querySelectorAll(".viewTopic");
  const joinForumBtn = document.getElementById("joinForum");
  const viewAllFaqBtn = document.getElementById("viewAllFaq");
  const suggestQuestionBtn = document.getElementById("suggestQuestion");

  viewTopicButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const topic = this.closest(".topicItem").querySelector("h4").textContent;
      showMessage(`Joining discussion: ${topic}`, "info");
    });
  });

  if (joinForumBtn) {
    joinForumBtn.addEventListener("click", function () {
      showMessage("Redirecting to community forum...", "info");

      // Simulate redirect
      setTimeout(() => {
        showMessage("Welcome to the community forum!", "success");
      }, 800);
    });
  }

  if (viewAllFaqBtn) {
    viewAllFaqBtn.addEventListener("click", function () {
      showMessage("Loading all FAQs...", "info");

      // Simulate loading
      setTimeout(() => {
        showMessage("All FAQs loaded successfully", "success");
      }, 1000);
    });
  }

  if (suggestQuestionBtn) {
    suggestQuestionBtn.addEventListener("click", function () {
      const question = prompt(
        "What question would you like to suggest for our FAQ?",
      );
      if (question && question.trim()) {
        showMessage(
          "Thank you for your suggestion! We'll review it soon.",
          "success",
        );
      }
    });
  }

  // ===== CHAT WIDGET FUNCTIONALITY =====
  const chatToggle = document.getElementById("chatToggle");
  const chatWidget = document.getElementById("chatWidget");
  const closeChat = document.getElementById("closeChat");
  const sendChatBtn = document.getElementById("sendChat");
  const chatInput = document.getElementById("chatInput");
  const chatBody = document.querySelector(".chatBody");

  function openChatWidget() {
    if (chatWidget) {
      chatWidget.classList.add("active");
      chatToggle.style.display = "none";

      // Auto-scroll to bottom
      setTimeout(() => {
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 100);
    }
  }

  function closeChatWidget() {
    if (chatWidget) {
      chatWidget.classList.remove("active");
      chatToggle.style.display = "flex";
    }
  }

  if (chatToggle) {
    chatToggle.addEventListener("click", openChatWidget);
  }

  if (closeChat) {
    closeChat.addEventListener("click", closeChatWidget);
  }

  if (sendChatBtn && chatInput) {
    sendChatBtn.addEventListener("click", sendChatMessage);
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendChatMessage();
      }
    });
  }

  function sendChatMessage() {
    const message = chatInput.value.trim();

    if (!message) {
      showMessage("Please enter a message", "error");
      return;
    }

    // Add user message
    const userMessage = document.createElement("div");
    userMessage.className = "chatMessage";
    userMessage.style.marginLeft = "auto";

    userMessage.innerHTML = `
            <div class="messageContent">
                <p>${message}</p>
                <span class="messageTime">Just now</span>
            </div>
        `;

    chatBody.appendChild(userMessage);
    chatInput.value = "";

    // Auto-scroll
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simulate agent response after delay
    setTimeout(() => {
      const responses = [
        "Thanks for your message! How can I assist you further?",
        "I understand. Let me check that for you.",
        "I'll help you with that right away.",
        "Could you provide more details about your issue?",
        "Let me transfer you to a specialist who can help better.",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      const agentMessage = document.createElement("div");
      agentMessage.className = "chatMessage agent";

      agentMessage.innerHTML = `
                <div class="messageContent">
                    <p>${randomResponse}</p>
                    <span class="messageTime">Just now</span>
                </div>
            `;

      chatBody.appendChild(agentMessage);

      // Auto-scroll
      chatBody.scrollTop = chatBody.scrollHeight;

      // Update badge
      updateChatBadge();
    }, 1000);
  }

  function updateChatBadge() {
    const chatBadge = document.querySelector(".chatBadge");
    if (chatBadge) {
      let currentCount = parseInt(chatBadge.textContent) || 0;
      currentCount++;
      chatBadge.textContent = currentCount;
      chatBadge.style.display = "flex";
    }
  }

  // ===== QUICK LINKS SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();

        // Close mobile menu if open
        if (navLinks && navLinks.classList.contains("active")) {
          navLinks.classList.remove("active");
          const icon = menuToggle.querySelector("i");
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }

        // Smooth scroll
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        // Highlight section
        targetElement.style.transition = "none";
        targetElement.style.boxShadow = "0 0 0 3px rgba(244, 180, 0, 0.3)";

        setTimeout(() => {
          targetElement.style.transition = "box-shadow 0.3s ease";
          targetElement.style.boxShadow = "";
        }, 1500);
      }
    });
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

  // =====  ANIMATIONS =====
  // Animate elements on scroll
  const animatedElements = document.querySelectorAll(
    ".helpCategoryCard, .articleCard, .contactCard, .statItem",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  animatedElements.forEach((element) => {
    element.style.animationPlayState = "paused";
    observer.observe(element);
  });

  // Welcome message
  setTimeout(() => {
    showMessage(
      "Welcome to Hobby Hive Help Center! How can we assist you?",
      "success",
    );
  }, 1000);

  // Initialize chat badge
  updateChatBadge();
});
