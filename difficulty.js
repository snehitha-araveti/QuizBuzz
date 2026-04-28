let selectedDifficulty = null;

      // Create floating particles
      function createParticles() {
        const particlesContainer = document.getElementById("particles-js");
        const particleCount = 50;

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

      function selectDifficulty(card, difficulty) {
        // Remove selected class from all cards
        document.querySelectorAll(".difficulty-card").forEach((c) => {
          c.classList.remove("selected");
        });

        // Add selected class to clicked card
        card.classList.add("selected");
        selectedDifficulty = difficulty;

        // Create ripple effect
        createRipple(card);

        // Play selection sound
        playSound("select");
      }

      function createRipple(element) {
        const ripple = document.createElement("div");
        ripple.style.position = "absolute";
        ripple.style.width = "20px";
        ripple.style.height = "20px";
        ripple.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
        ripple.style.borderRadius = "50%";
        ripple.style.pointerEvents = "none";
        ripple.style.transform = "translate(-50%, -50%) scale(0)";
        ripple.style.animation = "ripple 0.6s linear";
        ripple.style.zIndex = "4";

        // Position at center
        const rect = element.getBoundingClientRect();
        ripple.style.left = `${rect.width / 2}px`;
        ripple.style.top = `${rect.height / 2}px`;

        element.appendChild(ripple);

        setTimeout(() => {
          ripple.remove();
        }, 600);
      }

      function startQuiz() {
        if (!selectedDifficulty) {
          // Shake animation for feedback
          const cards = document.querySelectorAll(".difficulty-card");
          cards.forEach((card) => {
            card.style.animation = "shake 0.5s";
            setTimeout(() => {
              card.style.animation = "";
            }, 500);
          });

          // Create temporary error message
          showMessage("Please select a difficulty level first!", "error");
          return;
        }

        // Create confetti effect
        createConfetti();

        // Store the selected difficulty
        localStorage.setItem("selectedDifficulty", selectedDifficulty);

        // Add rocket launch sequence
        const btn = document.querySelector(".start-btn");
        btn.disabled = true;
        btn.innerHTML = "Preparing Launch... <span>🚀</span>";

        setTimeout(() => {
          btn.innerHTML = "3... <span>🚀</span>";
        }, 800);

        setTimeout(() => {
          btn.innerHTML = "2... <span>🚀</span>";
        }, 1600);

        setTimeout(() => {
          btn.innerHTML = "1... <span>🚀</span>";
        }, 2400);

        setTimeout(() => {
          btn.innerHTML =
            'Liftoff! <span style="transform: translateY(-100px)">🚀</span>';
          document.querySelector(".difficulty-container").style.animation =
            "fadeOut 0.5s forwards";
        }, 3200);

        setTimeout(() => {
          window.location.href = "quiz.html";
        }, 3700);
      }

      function createConfetti() {
        const colors = [
          "#6c5ce7",
          "#a29bfe",
          "#fd79a8",
          "#00b894",
          "#fdcb6e",
          "#e17055",
        ];
        const confettiCount = 150;

        for (let i = 0; i < confettiCount; i++) {
          const confetti = document.createElement("div");
          confetti.classList.add("confetti");

          // Random properties
          const size = Math.random() * 12 + 6;
          const color = colors[Math.floor(Math.random() * colors.length)];
          const left = Math.random() * 100;
          const animationDuration = Math.random() * 3 + 2;
          const delay = Math.random() * 3;

          confetti.style.width = `${size}px`;
          confetti.style.height = `${size}px`;
          confetti.style.backgroundColor = color;
          confetti.style.left = `${left}%`;
          confetti.style.animationDuration = `${animationDuration}s`;
          confetti.style.animationDelay = `${delay}s`;

          // Random shape (circle or square)
          if (Math.random() > 0.5) {
            confetti.style.borderRadius = "50%";
          } else {
            confetti.style.borderRadius = "0";
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
          }

          document.body.appendChild(confetti);

          // Remove after animation
          setTimeout(() => {
            confetti.remove();
          }, (animationDuration + delay) * 1000);
        }
      }

      function showMessage(text, type) {
        const message = document.createElement("div");
        message.textContent = text;
        message.style.position = "fixed";
        message.style.bottom = "30px";
        message.style.left = "50%";
        message.style.transform = "translateX(-50%)";
        message.style.backgroundColor =
          type === "error" ? "#e74c3c" : "#2ecc71";
        message.style.color = "white";
        message.style.padding = "15px 30px";
        message.style.borderRadius = "50px";
        message.style.zIndex = "1000";
        message.style.animation = "fadeInOut 3s";
        message.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.3)";
        message.style.fontWeight = "600";
        document.body.appendChild(message);

        setTimeout(() => {
          message.remove();
        }, 3000);
      }

      function playSound(type) {
        // In a real implementation, you would play actual sound files
        console.log(`Playing ${type} sound`);
      }

      // Initialize when page loads
      window.onload = function () {
        createParticles();

        // Add ripple animation to CSS
        const style = document.createElement("style");
        style.textContent = `
                @keyframes ripple {
                    to {
                        transform: translate(-50%, -50%) scale(15);
                        opacity: 0;
                    }
                }
                
                .confetti {
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background-color: #f00;
                    opacity: 0;
                    z-index: 1000;
                    animation: confettiFall 3s ease-in-out forwards;
                }
                
                @keyframes confettiFall {
                    0% {
                        transform: translateY(-100px) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
        document.head.appendChild(style);
      };