let selectedCategory = null;

      function selectCategory(card, category) {
        // Remove selected class from all cards
        document.querySelectorAll(".category-card").forEach((c) => {
          c.classList.remove("selected");
        });

        // Add selected class to clicked card
        card.classList.add("selected");
        selectedCategory = category;

        // Play selection sound
        playSound("select");
      }

      function goToDifficulty() {
        if (!selectedCategory) {
          // Shake animation for feedback
          const cards = document.querySelectorAll(".category-card");
          cards.forEach((card) => {
            card.style.animation = "shake 0.5s";
            setTimeout(() => {
              card.style.animation = "";
            }, 500);
          });

          // Play error sound
          playSound("error");

          // Create temporary error message
          const errorMsg = document.createElement("div");
          errorMsg.textContent = "Please select a category first!";
          errorMsg.style.position = "fixed";
          errorMsg.style.bottom = "20px";
          errorMsg.style.left = "50%";
          errorMsg.style.transform = "translateX(-50%)";
          errorMsg.style.backgroundColor = "#e74c3c";
          errorMsg.style.color = "white";
          errorMsg.style.padding = "10px 20px";
          errorMsg.style.borderRadius = "5px";
          errorMsg.style.zIndex = "1000";
          errorMsg.style.animation = "fadeInOut 3s";
          document.body.appendChild(errorMsg);

          setTimeout(() => {
            errorMsg.remove();
          }, 3000);

          return;
        }

        // Play success sound
        playSound("success");

        // Store the selected category
        localStorage.setItem("selectedCategory", selectedCategory);

        // Add fade out animation before redirect
        document.querySelector(".quiz-container").style.animation =
          "fadeOut 0.5s forwards";
        setTimeout(() => {
          window.location.href = "difficulty.html";
        }, 500);
      }

      function playSound(type) {
        // In a real implementation, you would play actual sound files
        console.log(`Playing ${type} sound`);
      }

      // Create floating particles
      function createParticles() {
        const particlesContainer = document.getElementById("particles-js");
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
          const particle = document.createElement("div");
          particle.classList.add("particle");

          // Random size between 2px and 6px
          const size = Math.random() * 4 + 2;
          particle.style.width = `${size}px`;
          particle.style.height = `${size}px`;

          // Random position
          particle.style.left = `${Math.random() * 100}%`;
          particle.style.top = `${Math.random() * 100}%`;

          // Random animation duration
          const duration = Math.random() * 20 + 10;
          particle.style.animationDuration = `${duration}s`;

          // Random delay
          particle.style.animationDelay = `${Math.random() * 5}s`;

          particlesContainer.appendChild(particle);
        }
      }

      // Initialize particles when page loads
      window.onload = function () {
        createParticles();

        // Add keypress event for accessibility
        document.addEventListener("keypress", function (e) {
          if (e.key === "Enter" && selectedCategory) {
            goToDifficulty();
          }
        });
      };