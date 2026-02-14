const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

const dropdowns = document.querySelectorAll(".nav__dropdown");

dropdowns.forEach((drop) => {
  const btn = drop.querySelector(".dropbtn");

  btn.addEventListener("click", (e) => {
    if (window.innerWidth <= 720) {
      e.preventDefault();
      drop.classList.toggle("active");
    }
  });
});
