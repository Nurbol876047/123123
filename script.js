const layers = Array.from(document.querySelectorAll(".layer"));
const fullscreenButton = document.querySelector(".fullscreen-btn");

const getFullscreenElement = () =>
  document.fullscreenElement ||
  document.webkitFullscreenElement ||
  document.mozFullScreenElement ||
  document.msFullscreenElement;

const requestFullscreen = (element) =>
  element.requestFullscreen?.() ||
  element.webkitRequestFullscreen?.() ||
  element.mozRequestFullScreen?.() ||
  element.msRequestFullscreen?.();

const exitFullscreen = () =>
  document.exitFullscreen?.() ||
  document.webkitExitFullscreen?.() ||
  document.mozCancelFullScreen?.() ||
  document.msExitFullscreen?.();

const updateFullscreenButton = () => {
  if (!fullscreenButton) return;
  const isFullscreen = Boolean(getFullscreenElement()) || document.body.classList.contains("pseudo-fullscreen");
  fullscreenButton.textContent = isFullscreen ? "Выйти из полноэкранного" : "На весь экран";
  fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
};

if (fullscreenButton) {
  fullscreenButton.addEventListener("click", async () => {
    const isFullscreen = Boolean(getFullscreenElement());
    const root = document.documentElement;

    try {
      if (!isFullscreen) {
        const requested = await requestFullscreen(root);
        if (!requested) {
          document.body.classList.add("pseudo-fullscreen");
        }
      } else {
        const exited = await exitFullscreen();
        if (!exited) {
          document.body.classList.remove("pseudo-fullscreen");
        }
      }
    } catch (error) {
      document.body.classList.toggle("pseudo-fullscreen", !document.body.classList.contains("pseudo-fullscreen"));
      console.warn("Fullscreen error:", error);
    }

    updateFullscreenButton();
  });

  document.addEventListener("fullscreenchange", () => {
    if (!getFullscreenElement()) {
      document.body.classList.remove("pseudo-fullscreen");
    }
    updateFullscreenButton();
  });

  updateFullscreenButton();
}

layers.forEach((layer) => {
  const button = layer.querySelector(".layer__button");
  const content = layer.querySelector(".layer__content");

  if (!button || !content) return;

  button.addEventListener("click", () => {
    const isOpen = content.classList.contains("is-open");

    layers.forEach((otherLayer) => {
      const otherContent = otherLayer.querySelector(".layer__content");
      const otherButton = otherLayer.querySelector(".layer__button");

      if (otherContent) otherContent.classList.remove("is-open");
      if (otherButton) otherButton.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      content.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      content.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
});

