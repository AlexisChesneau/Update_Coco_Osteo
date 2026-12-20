// Menu burger (mobile) : tiroir latéral accessible au clavier
(function () {
  const menuButton = document.getElementById("menu-button");
  const menu = document.getElementById("menu");
  const menuOverlay = document.getElementById("menu-overlay");
  const mobileQuery = window.matchMedia("(max-width: 767px)");

  function isMenuOpen() {
    return document.body.classList.contains("menu-open");
  }

  function setMenuOpen(open, moveFocus) {
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    if (open && moveFocus) {
      const firstLink = menu.querySelector("a");
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  }

  menuButton.addEventListener("click", function () {
    setMenuOpen(!isMenuOpen(), true);
  });

  // fermeture au clic à côté du menu
  menuOverlay.addEventListener("click", function () {
    setMenuOpen(false);
  });

  // fermeture au clic sur un lien
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (!isMenuOpen()) return;

    if (event.key === "Escape") {
      setMenuOpen(false);
      menuButton.focus();
      return;
    }

    // garde le focus dans le menu ouvert
    if (event.key === "Tab") {
      const focusables = [menuButton].concat(
        Array.prototype.slice.call(menu.querySelectorAll("a"))
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // referme le menu si on repasse en affichage desktop
  mobileQuery.addEventListener("change", function (event) {
    if (!event.matches) setMenuOpen(false);
  });
})();
