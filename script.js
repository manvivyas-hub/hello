document.addEventListener("DOMContentLoaded", () => {
  // 1. MOBILE MENU TOGGLE
  const menuToggle = document.getElementById("menuToggle");
  const navTabs = document.getElementById("navTabs");

  if (menuToggle && navTabs) {
    menuToggle.addEventListener("click", () => {
      navTabs.classList.toggle("open");
    });
  }

  // 2. USER SEARCH SIMULATION
  const searchBtn = document.getElementById("searchBtn");
  const userSearchInput = document.getElementById("userSearch");

  if (searchBtn && userSearchInput) {
    searchBtn.addEventListener("click", () => {
      const handle = userSearchInput.value.trim();
      if (handle) {
        alert(`Navigating to LeetForces user profile: ${handle}`);
      } else {
        alert("Please enter a valid handle name.");
      }
    });

    userSearchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        searchBtn.click();
      }
    });
  }

  // 3. TAB ACTIVE STATE HIGHLIGHTING
  const navLinks = document.querySelectorAll(".nav-tabs li a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((item) =>
        item.parentElement.classList.remove("active")
      );
      this.parentElement.classList.add("active");

      // Auto-close mobile menu on selection
      if (window.innerWidth <= 868) {
        navTabs.classList.remove("open");
      }
    });
  });
});