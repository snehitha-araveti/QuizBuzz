// Create twinkling stars background
function createStars() {
    const starsContainer = document.getElementById("stars");
    const starCount = window.innerWidth < 768 ? 50 : 100;

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      star.classList.add("star");

      // Random properties
      const size = Math.random() * 3 + 1;
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      const delay = Math.random() * 5;
      const duration = Math.random() * 5 + 5;
      const opacity = Math.random() * 0.7 + 0.3;

      // Apply styles
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${posX}%`;
      star.style.top = `${posY}%`;
      star.style.setProperty("--duration", `${duration}s`);
      star.style.setProperty("--opacity", opacity);
      star.style.animationDelay = `${delay}s`;

      starsContainer.appendChild(star);
    }
  }

  // Tab functionality
  function setupTabs() {
    const tabs = document.querySelectorAll(".tab");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        // Remove active class from all tabs
        tabs.forEach((t) => t.classList.remove("active"));

        // Add active class to clicked tab
        tab.classList.add("active");

        // In a real app, you would load different leaderboard data here
        // based on the selected tab
      });
    });
  }

  // Event listeners
  document.getElementById("goBackBtn").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  // Initialize on load
  window.addEventListener("load", () => {
    createStars();
    setupTabs();
  });