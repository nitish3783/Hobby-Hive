document.addEventListener("DOMContentLoaded", function () {
  // Function to show success message (reused from previous updates)
  function showSuccessMessage(parentElement, message) {
    const successDiv = document.createElement("div");
    successDiv.textContent = message;
    successDiv.style.cssText = `
            background-color: #F4B400;
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            margin-top: 10px;
            font-size: 14px;
            text-align: center;
            opacity: 1;
            transition: opacity 0.5s ease;
        `;
    parentElement.appendChild(successDiv);
    setTimeout(() => {
      successDiv.style.opacity = "0";
      setTimeout(() => successDiv.remove(), 500);
    }, 3000);
  }

  // Mobile menu toggle (shared with home, but ensuring it works here)
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });
  }

  // Add to Favorites functionality
  const addToFavButtons = document.querySelectorAll(".addToFav");
  addToFavButtons.forEach((button) => {
    const hobbyId = button.getAttribute("data-id");
    const hobbyTitle = button.getAttribute("data-title");
    const icon = button.querySelector("i");

    // Load favorites from localStorage
    const favorites = JSON.parse(
      localStorage.getItem("hobbyFavorites") || "[]",
    );
    if (favorites.includes(hobbyId)) {
      button.classList.add("favorited");
      icon.classList.remove("far");
      icon.classList.add("fas");
    }

    button.addEventListener("click", function () {
      const isFavorited = button.classList.contains("favorited");
      if (isFavorited) {
        // Remove from favorites
        const updatedFavorites = favorites.filter((id) => id !== hobbyId);
        localStorage.setItem(
          "hobbyFavorites",
          JSON.stringify(updatedFavorites),
        );
        button.classList.remove("favorited");
        icon.classList.remove("fas");
        icon.classList.add("far");
        showSuccessMessage(
          button.parentElement,
          `${hobbyTitle} removed from favorites.`,
        );
      } else {
        // Add to favorites
        favorites.push(hobbyId);
        localStorage.setItem("hobbyFavorites", JSON.stringify(favorites));
        button.classList.add("favorited");
        icon.classList.remove("far");
        icon.classList.add("fas");
        showSuccessMessage(
          button.parentElement,
          `${hobbyTitle} added to favorites!`,
        );
      }
    });
  });

  // Like button toggle
  const likeButtons = document.querySelectorAll(".likeBtn");
  likeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = button.querySelector("i");
      const countText = button.textContent.trim();
      const countMatch = countText.match(/(\d+)/);
      let count = countMatch ? parseInt(countMatch[1]) : 0;

      if (icon.classList.contains("far")) {
        icon.classList.remove("far");
        icon.classList.add("fas");
        count++;
        showSuccessMessage(button.parentElement, "Liked!");
      } else {
        icon.classList.remove("fas");
        icon.classList.add("far");
        count = Math.max(0, count - 1);
        showSuccessMessage(button.parentElement, "Unliked.");
      }
      button.innerHTML = `<i class="${icon.className}"></i> ${count}`;
    });
  });

  // Comment button
  const commentButtons = document.querySelectorAll(".commentBtn");
  commentButtons.forEach((button) => {
    button.addEventListener("click", function () {
      showSuccessMessage(button.parentElement, "Commented successfully!.");
    });
  });

  // Newsletter form handling
  const newsletterForms = document.querySelectorAll(".newsletterForm");
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        showSuccessMessage(form, "Thank you for subscribing!");
        form.reset();
      } else {
        showSuccessMessage(form, "Please enter a valid email address.");
      }
    });
  });
});
