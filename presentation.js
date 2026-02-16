const navLinks = Array.from(document.querySelectorAll(".deck-nav a"));
const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = document.querySelector('[data-action="prev"]');
const nextBtn = document.querySelector('[data-action="next"]');
let activeIndex = 0;

const highlightNav = () => {
  const scrollPosition = window.scrollY + window.innerHeight * 0.4;
  let activeId = slides[0]?.id || "slide-1";

  slides.forEach((slide) => {
    if (slide.offsetTop <= scrollPosition) {
      activeId = slide.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.style.background = isActive ? "#2b6dd8" : "#fff";
    link.style.color = isActive ? "#fff" : "#0c0c0f";
  });

  activeIndex = slides.findIndex((slide) => slide.id === activeId);
  if (prevBtn) prevBtn.disabled = activeIndex <= 0;
  if (nextBtn) nextBtn.disabled = activeIndex >= slides.length - 1;
};

const scrollToSlide = (index) => {
  const target = slides[index];
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    const nextIndex = Math.max(0, activeIndex - 1);
    scrollToSlide(nextIndex);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    const nextIndex = Math.min(slides.length - 1, activeIndex + 1);
    scrollToSlide(nextIndex);
  });
}

window.addEventListener("scroll", highlightNav);
window.addEventListener("load", highlightNav);

