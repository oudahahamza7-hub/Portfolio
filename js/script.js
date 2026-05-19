// =========================================
// Loading Animation
// =========================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 1000);

  }, 1200);
});

// =========================================
// Typing Animation
// =========================================
new Typed("#typed", {
  strings: [
    "Web Developer",
    "UI Designer",
    "Creative Programmer"
  ],
  typeSpeed: 70,
  backSpeed: 40,
  backDelay: 1400,
  loop: true
});

// =========================================
// Scroll Reveal Animation
// =========================================
const reveals = document.querySelectorAll(".reveal");

function revealElements() {

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;
    const revealTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealElements);
revealElements();

// =========================================
// Particle Generator
// =========================================
const particlesContainer = document.getElementById("particles");

if (particlesContainer) {
  for (let i = 0; i < 70; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    particle.style.animationDuration =
      5 + Math.random() * 10 + "s";

    particle.style.opacity =
      Math.random();

    particlesContainer.appendChild(particle);
  }
}
