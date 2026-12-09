// =========================================================
// 4. AUTOMATIC SLIDESHOW WITH MANUAL CONTROLS
// =========================================================
let slideIndex = 1;
let slideTimer;

function showSlides(n) {
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
}

function changeSlide(n) {
  clearInterval(slideTimer);
  showSlides((slideIndex += n));
  startAutoSlide();
}

function currentSlide(n) {
  clearInterval(slideTimer);
  showSlides((slideIndex = n));
  startAutoSlide();
}

function startAutoSlide() {
  slideTimer = setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
  }, 4000); // Advances every 4 seconds
}

// Initialize slideshow on page load
showSlides(slideIndex);
startAutoSlide();

// =========================================================
// 6. PROGRESS BAR (SKILL BARS & PAGE SCROLL BAR)
// =========================================================
const progressFills = document.querySelectorAll(".progress-fill");
const animateSkillsBtn = document.getElementById("animateSkillsBtn");

function fillSkillBars() {
  progressFills.forEach((bar) => {
    bar.style.width = "0%";
    setTimeout(() => {
      bar.style.width = bar.getAttribute("data-width");
    }, 150);
  });
}

// Fill bars automatically on load and on button click
window.addEventListener("load", fillSkillBars);
animateSkillsBtn.addEventListener("click", fillSkillBars);

// Top Page Scroll Progress Bar + Active Side Navigation Highlight
const scrollProgressBar = document.getElementById("scrollProgressBar");
const sections = document.querySelectorAll("header[id], section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  // Update top scroll progress bar
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  scrollProgressBar.style.width = scrollPercentage + "%";

  // Update active side navigation link
  let currentSection = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// =========================================================
// 7. COLLAPSIBLE ACCORDION SECTION
// =========================================================
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach((button) => {
  button.addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    const icon = this.querySelector(".icon");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      icon.textContent = "+";
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      icon.textContent = "−";
    }
  });
});

// =========================================================
// 2. FORM ON IMAGE INTERACTIVITY (SHOW PASSWORD & SUBMIT)
// =========================================================
const togglePasswordBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("psw");

togglePasswordBtn.addEventListener("click", function () {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  this.textContent = isPassword ? "Hide" : "Show";
});

const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  formMessage.textContent = `Welcome back, ${email}! Login successful.`;
  loginForm.reset();
  passwordInput.type = "password";
  togglePasswordBtn.textContent = "Show";
});