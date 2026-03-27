document.addEventListener("DOMContentLoaded", function () {
  console.log("Hobby Hive Dashboard - Professional Edition Loaded");

  // ===== MOBILE NAVIGATION TOGGLE =====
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
  }

  // ===== MOBILE SIDEBAR TOGGLE =====
  const sidebarToggle = document.createElement("button");
  sidebarToggle.className = "sidebarToggle";
  sidebarToggle.innerHTML = '<i class="fas fa-bars"></i>';
  sidebarToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: var(--primary-color);
        color: var(--text-primary);
        border: none;
        font-size: 1.3rem;
        cursor: pointer;
        z-index: 998;
        box-shadow: var(--shadow-lg);
        display: none;
        align-items: center;
        justify-content: center;
        transition: var(--transition);
    `;

  document.body.appendChild(sidebarToggle);

  const dashboardSidebar = document.querySelector(".dashboardSidebar");

  // Show/hide sidebar toggle based on screen size
  function updateSidebarToggle() {
    if (window.innerWidth <= 1023 && dashboardSidebar) {
      sidebarToggle.style.display = "flex";
    } else {
      sidebarToggle.style.display = "none";
      if (dashboardSidebar) {
        dashboardSidebar.classList.remove("active");
        const icon = sidebarToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    }
  }

  updateSidebarToggle();

  if (dashboardSidebar) {
    sidebarToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      dashboardSidebar.classList.toggle("active");
      const icon = sidebarToggle.querySelector("i");

      if (dashboardSidebar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
        sidebarToggle.style.transform = "rotate(90deg)";
        sidebarToggle.style.background = "var(--accent-color)";
        sidebarToggle.style.color = "white";
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
        sidebarToggle.style.transform = "rotate(0deg)";
        sidebarToggle.style.background = "var(--primary-color)";
        sidebarToggle.style.color = "var(--text-primary)";
      }
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", function (event) {
      if (
        window.innerWidth <= 1023 &&
        dashboardSidebar &&
        dashboardSidebar.classList.contains("active")
      ) {
        if (
          !event.target.closest(".dashboardSidebar") &&
          !event.target.closest(".sidebarToggle")
        ) {
          dashboardSidebar.classList.remove("active");
          const icon = sidebarToggle.querySelector("i");
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
          sidebarToggle.style.transform = "rotate(0deg)";
          sidebarToggle.style.background = "var(--primary-color)";
          sidebarToggle.style.color = "var(--text-primary)";
        }
      }
    });
  }

  // Update sidebar toggle visibility on resize
  window.addEventListener("resize", updateSidebarToggle);

  // ===== ACTIVITY CHART =====
  const activityChart = document.getElementById("activityChart");
  if (activityChart) {
    createEnhancedActivityChart();
  }

  function createEnhancedActivityChart() {
    const ctx = activityChart.getContext("2d");
    const container = activityChart.parentElement;

    // Set canvas dimensions with device pixel ratio for sharpness
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();

    activityChart.width = rect.width * dpr;
    activityChart.height = 300 * dpr;
    activityChart.style.width = `${rect.width}px`;
    activityChart.style.height = "300px";

    ctx.scale(dpr, dpr);

    // Chart data for different time periods
    const chartData = {
      week: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        activities: [65, 59, 80, 81, 56, 55, 40],
        projects: [28, 48, 40, 19, 86, 27, 90],
        connections: [30, 25, 35, 45, 40, 50, 55],
      },
      month: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        activities: [45, 60, 75, 82],
        projects: [35, 52, 48, 65],
        connections: [28, 35, 42, 50],
      },
      year: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        activities: [30, 40, 55, 60, 75, 80, 82, 78, 85, 88, 90, 95],
        projects: [25, 35, 45, 50, 60, 65, 70, 68, 75, 80, 85, 90],
        connections: [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
      },
    };

    let currentData = chartData.week;

    function drawChart() {
      const width = rect.width;
      const height = 300;
      const padding = 50;
      const chartWidth = width - padding * 2;
      const chartHeight = height - padding * 2;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw background
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = "#E0DED9";
      ctx.lineWidth = 1;

      // Horizontal grid lines
      const gridLines = 5;
      for (let i = 0; i <= gridLines; i++) {
        const y = padding + (chartHeight / gridLines) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = "#777777";
        ctx.font = "12px Arial";
        ctx.textAlign = "right";
        ctx.fillText(`${100 - (100 / gridLines) * i}`, padding - 10, y + 4);
      }

      // X-axis labels
      ctx.fillStyle = "#777777";
      ctx.font = "12px Arial";
      ctx.textAlign = "center";
      const labelCount = currentData.labels.length;
      const labelWidth = chartWidth / (labelCount - 1);

      currentData.labels.forEach((label, i) => {
        const x = padding + (chartWidth / (labelCount - 1)) * i;
        ctx.fillText(label, x, height - padding + 20);
      });

      // Find max value for scaling
      const allData = [
        ...currentData.activities,
        ...currentData.projects,
        ...currentData.connections,
      ];
      const maxValue = Math.max(...allData);

      // Draw lines
      function drawLine(data, color, label) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        ctx.beginPath();

        data.forEach((value, i) => {
          const x = padding + (chartWidth / (data.length - 1)) * i;
          const y = padding + chartHeight - (value / maxValue) * chartHeight;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });

        ctx.stroke();

        // Draw data points
        data.forEach((value, i) => {
          const x = padding + (chartWidth / (data.length - 1)) * i;
          const y = padding + chartHeight - (value / maxValue) * chartHeight;

          // Gradient for points
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, "#FFFFFF");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      // Draw the three lines
      drawLine(currentData.activities, "#F4B400", "Activities");
      drawLine(currentData.projects, "#FF6F61", "Projects");
      drawLine(currentData.connections, "#4CAF50", "Connections");

      // Draw chart title
      ctx.fillStyle = "#2B2B2B";
      ctx.font = "bold 16px Arial";
      ctx.textAlign = "left";
      ctx.fillText("Weekly Activity Overview", padding, 30);

      // Draw legend
      const legendItems = [
        { label: "Activities", color: "#F4B400" },
        { label: "Projects", color: "#FF6F61" },
        { label: "Connections", color: "#4CAF50" },
      ];

      legendItems.forEach((item, i) => {
        const x = width - padding - 150 + i * 120;

        // Legend color box
        ctx.fillStyle = item.color;
        ctx.fillRect(x, padding - 30, 15, 15);

        // Legend text
        ctx.fillStyle = "#555555";
        ctx.font = "12px Arial";
        ctx.textAlign = "left";
        ctx.fillText(item.label, x + 20, padding - 20);
      });
    }

    // Initial draw
    drawChart();

    // Time filter functionality
    const timeFilterBtns = document.querySelectorAll(".timeFilterBtn");
    timeFilterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Remove active class from all buttons
        timeFilterBtns.forEach((b) => b.classList.remove("active"));

        // Add active class to clicked button
        this.classList.add("active");

        // Update chart data based on filter
        const filter = this.textContent.toLowerCase();
        currentData = chartData[filter];

        // Update chart title
        const chartTitle = document
          .querySelector(".chartContainer canvas")
          .parentElement.parentElement.querySelector("h2");
        if (chartTitle) {
          const titles = {
            week: "Weekly Activity Overview",
            month: "Monthly Activity Overview",
            year: "Yearly Activity Overview",
          };
          chartTitle.textContent = titles[filter];
        }

        drawChart();

        // Show toast notification
        showToast(`Showing ${filter} activity data`, "info");
      });
    });

    // Redraw on window resize
    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        const rect = container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        activityChart.width = rect.width * dpr;
        activityChart.height = 300 * dpr;
        activityChart.style.width = `${rect.width}px`;
        activityChart.style.height = "300px";

        const ctx = activityChart.getContext("2d");
        ctx.scale(dpr, dpr);

        drawChart();
      }, 250);
    });
  }

  // ===== DAILY CHALLENGE =====
  const completeChallengeBtn = document.getElementById("completeChallenge");
  if (completeChallengeBtn) {
    completeChallengeBtn.addEventListener("click", function () {
      const challengeProgress = this.closest(".dailyChallenge").querySelector(
        ".challengeProgress .progressFill",
      );

      if (parseInt(challengeProgress.style.width) < 100) {
        challengeProgress.style.width = "100%";
        this.innerHTML = '<i class="fas fa-check-double"></i> Completed';
        this.disabled = true;
        this.style.opacity = "0.7";

        // Update stats
        const points = document.querySelector(
          ".statItem:nth-child(2) .statValue",
        );
        if (points) {
          const currentPoints = parseInt(points.textContent.replace(",", ""));
          points.textContent = (currentPoints + 50).toLocaleString();
        }

        showToast("Daily challenge completed! +50 points earned", "success");
      }
    });
  }

  // ===== GOAL MANAGEMENT =====
  const addGoalBtn = document.getElementById("addGoalBtn");
  if (addGoalBtn) {
    addGoalBtn.addEventListener("click", function () {
      showToast("Opening goal creation form...", "info");

      setTimeout(() => {
        const goalsGrid = document.querySelector(".goalsGrid");
        if (goalsGrid) {
          const newGoal = document.createElement("div");
          newGoal.className = "goalCard";
          newGoal.innerHTML = `
                        <div class="goalHeader">
                            <h3><i class="fas fa-bullseye"></i> New Goal</h3>
                            <span class="goalDeadline">Due: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                        </div>
                        <p>Your newly created goal description</p>
                        <div class="goalProgress">
                            <div class="progressBar">
                                <div class="progressFill" style="width: 10%"></div>
                            </div>
                            <span>10% Complete</span>
                        </div>
                        <div class="goalTasks">
                            <span><i class="fas fa-check-circle"></i> 1/10 tasks done</span>
                        </div>
                    `;
          goalsGrid.appendChild(newGoal);
          showToast("New goal created successfully!", "success");
        }
      }, 1000);
    });
  }

  // ===== PROJECT ACTIONS =====
  document.querySelectorAll(".projectCard .btnSmall").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const projectTitle =
        this.closest(".projectCard").querySelector("h3").textContent;

      if (this.innerHTML.includes("Share")) {
        showToast(`Sharing "${projectTitle}" with community...`, "info");
        setTimeout(() => {
          showToast(`"${projectTitle}" shared successfully!`, "success");
          this.innerHTML = '<i class="fas fa-check"></i> Shared';
          this.disabled = true;
          this.style.opacity = "0.7";
        }, 1000);
      } else if (this.innerHTML.includes("Update")) {
        showToast(`Opening update form for "${projectTitle}"...`, "info");
        // In a real app, this would open an update modal
      }
    });
  });

  // ===== EVENT REGISTRATION =====
  document.querySelectorAll(".eventItem .btnSmall").forEach((btn) => {
    btn.addEventListener("click", function () {
      const eventItem = this.closest(".eventItem");
      const eventTitle = eventItem.querySelector("h3").textContent;
      const eventStatus = eventItem.querySelector(".eventStatus");

      if (btn.textContent.includes("Register")) {
        showToast(`Registering for "${eventTitle}"...`, "info");
        setTimeout(() => {
          showToast(`Successfully registered for "${eventTitle}"!`, "success");
          btn.textContent = "View Details";
          if (eventStatus) {
            eventStatus.textContent = "Registered";
            eventStatus.className = "eventStatus registered";
          }
        }, 1000);
      }
    });
  });

  // ===== CONNECTION ACTIONS =====
  document.querySelectorAll(".connectionCard .btnSmall").forEach((btn) => {
    btn.addEventListener("click", function () {
      const connectionCard = this.closest(".connectionCard");
      const userName = connectionCard.querySelector("h4").textContent;

      if (this.innerHTML.includes("Message")) {
        showToast(`Opening chat with ${userName}...`, "info");
        setTimeout(() => {
          showToast(`Chat opened with ${userName}`, "success");
        }, 500);
      } else if (this.innerHTML.includes("Follow")) {
        showToast(`Following ${userName}...`, "info");
        setTimeout(() => {
          showToast(`Now following ${userName}!`, "success");
          this.innerHTML = '<i class="fas fa-check"></i> Following';
          this.disabled = true;
          this.style.opacity = "0.7";
        }, 800);
      }
    });
  });

  // ===== NEW PROJECT BUTTON =====
  const newProjectBtn = document.getElementById("newProjectBtn");
  if (newProjectBtn) {
    newProjectBtn.addEventListener("click", function () {
      showToast("Opening new project creation form...", "info");
      setTimeout(() => {
        showToast("Start creating your amazing project!", "success");
      }, 500);
    });
  }

  // ===== SHARE PROGRESS BUTTON =====
  const shareProgressBtn = document.getElementById("shareProgressBtn");
  if (shareProgressBtn) {
    shareProgressBtn.addEventListener("click", function () {
      showToast("Sharing your progress with the community...", "info");
      setTimeout(() => {
        showToast("Progress shared successfully!", "success");
      }, 1000);
    });
  }

  // ===== SIDEBAR NAVIGATION =====
  document.querySelectorAll(".sidebarLink").forEach((link) => {
    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 1023) {
        if (dashboardSidebar) {
          dashboardSidebar.classList.remove("active");
          const icon = sidebarToggle.querySelector("i");
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
          sidebarToggle.style.transform = "rotate(0deg)";
          sidebarToggle.style.background = "var(--primary-color)";
          sidebarToggle.style.color = "var(--text-primary)";
        }
      }

      // Remove active class from all links
      document
        .querySelectorAll(".sidebarLink")
        .forEach((l) => l.classList.remove("active"));

      // Add active class to clicked link
      this.classList.add("active");

      // Show toast notification
      const sectionName = this.querySelector("span").textContent;
      showToast(`Loading ${sectionName}...`, "info");

      // Smooth scroll to section if anchor exists
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // ===== RESOURCE BUTTONS =====
  document.querySelectorAll(".resourceCard .btnSmall").forEach((btn) => {
    btn.addEventListener("click", function () {
      const resourceTitle =
        this.closest(".resourceCard").querySelector("h4").textContent;
      showToast(`Opening "${resourceTitle}"...`, "info");
      // In a real app, this would open the resource
    });
  });

  // ===== QUICK ACTIONS =====
  document.querySelectorAll(".actionBtn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const actionText = this.querySelector("span").textContent;
      showToast(`Initiating: ${actionText}...`, "info");
      // In a real app, this would trigger the respective action
    });
  });

  // ===== PROGRESS BAR ANIMATIONS =====
  const progressBars = document.querySelectorAll(".progressFill");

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
              progressFill.style.transition =
                "width 1.5s cubic-bezier(0.4, 0, 0.2, 1)";
              progressFill.style.width = width;
              progressFill.dataset.animated = "true";
            }, 300);
          }
        }
      });
    },
    { threshold: 0.3 },
  );

  progressBars.forEach((bar) => {
    observer.observe(bar);
  });

  // ===== CARD HOVER EFFECTS =====
  document
    .querySelectorAll(
      ".statCard, .projectCard, .goalCard, .skillProgress, .connectionCard",
    )
    .forEach((card) => {
      card.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-8px)";
        this.style.boxShadow = "0 15px 40px rgba(31, 42, 68, 0.15)";
      });

      card.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
        this.style.boxShadow = "var(--shadow)";
      });
    });

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.querySelector(".newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value;

      if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Thank you for subscribing to our newsletter!", "success");
        emailInput.value = "";
      } else {
        showToast("Please enter a valid email address", "error");
      }
    });
  }

  // ===== TOAST NOTIFICATION SYSTEM =====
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

  // ===== USER MENU INTERACTION =====
  const userMenu = document.querySelector(".userMenu");
  if (userMenu) {
    userMenu.addEventListener("click", function () {
      showToast("Opening user profile...", "info");
      // In a real app, this would open a dropdown menu
    });
  }

  // ===== INITIAL WELCOME TOAST =====
  setTimeout(() => {
    showToast("Welcome back to your professional dashboard, Sarah!", "success");
  }, 1500);

  // ===== SCROLL TO TOP FUNCTIONALITY =====
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color);
        color: var(--text-primary);
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        z-index: 997;
        box-shadow: var(--shadow-lg);
        display: none;
        align-items: center;
        justify-content: center;
        transition: var(--transition);
        opacity: 0;
        transform: translateY(20px);
    `;

  document.body.appendChild(scrollTopBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "flex";
      setTimeout(() => {
        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.transform = "translateY(0)";
      }, 10);
    } else {
      scrollTopBtn.style.opacity = "0";
      scrollTopBtn.style.transform = "translateY(20px)";
      setTimeout(() => {
        if (window.scrollY <= 300) {
          scrollTopBtn.style.display = "none";
        }
      }, 300);
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ===== LOADING SIMULATION FOR DEMO PURPOSES =====
  function simulateLoading(element, delay = 500) {
    if (!element) return;

    const originalContent = element.innerHTML;
    element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    element.disabled = true;

    setTimeout(() => {
      element.innerHTML = originalContent;
      element.disabled = false;
    }, delay);
  }

  // Add loading simulation to main action buttons
  document.querySelectorAll(".btnPrimary, .btnSecondary").forEach((btn) => {
    if (
      !btn.id.includes("newProjectBtn") &&
      !btn.id.includes("shareProgressBtn")
    ) {
      btn.addEventListener("click", function () {
        simulateLoading(this, 1000);
      });
    }
  });

  console.log("Professional Dashboard initialized successfully!");
});
