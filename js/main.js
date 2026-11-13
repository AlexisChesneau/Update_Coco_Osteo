// Lien actif dans le menu selon la section visible
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("#menu a");
  let ticking = false;

  function onScroll() {
    let current = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href").substring(1);
      const isActive = href === current;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  // Visionneuse : agrandir les tarifs et les témoignages
  const links = document.querySelectorAll("a[data-lightbox]");
  if (!links.length || typeof HTMLDialogElement !== "function") return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML =
    '<button type="button" class="lightbox__close" aria-label="Fermer">' +
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
    '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
    "</button><img alt=\"\" />";
  document.body.appendChild(dialog);
  const dialogImg = dialog.querySelector("img");

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const img = link.querySelector("img");
      dialogImg.src = link.getAttribute("href");
      dialogImg.alt = img ? img.alt : "";
      dialog.showModal();
    });
  });

  dialog
    .querySelector(".lightbox__close")
    .addEventListener("click", function () {
      dialog.close();
    });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
});
