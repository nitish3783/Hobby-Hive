document.addEventListener("DOMContentLoaded", function () {
  console.log("Additional scripts loaded.");

  // Prevent broken images from showing error
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("error", function () {
      this.style.display = "none";
    });
  });

  // Add active state to current page in navigation
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".navLinks a");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");
    if (
      currentPage === linkPage ||
      (currentPage === "" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
