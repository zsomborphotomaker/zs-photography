document.addEventListener("DOMContentLoaded", () => {
  const photos = Array.from(document.querySelectorAll(".gallery img"));
  const lightbox = document.getElementById("lightbox");
  const bigImage = document.getElementById("bigImage");
  const caption = document.getElementById("caption");
  const close = document.getElementById("close");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  if (!photos.length || !lightbox) return;
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    bigImage.src = photos[current].src;
    bigImage.alt = photos[current].alt;
    caption.textContent = photos[current].dataset.caption || photos[current].alt;
    lightbox.style.display = "flex";
    lightbox.setAttribute("aria-hidden", "false");
  }
  function hide() {
    lightbox.style.display = "none";
    lightbox.setAttribute("aria-hidden", "true");
  }
  photos.forEach((photo, index) => photo.addEventListener("click", () => show(index)));
  close.addEventListener("click", hide);
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) hide(); });
  document.addEventListener("keydown", event => {
    if (lightbox.style.display !== "flex") return;
    if (event.key === "Escape") hide();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
});
