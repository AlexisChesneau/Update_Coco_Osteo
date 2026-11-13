// Animations discrètes : texte d'accueil, apparition au scroll, bouton « retour en haut »
(function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Texte d'accueil : apparition progressive
  document.querySelectorAll(".anim-title").forEach(function (element, index) {
    setTimeout(function () {
      element.classList.add("is-in");
    }, reduceMotion ? 0 : 250 + 350 * index);
  });

  // Apparition au scroll
  let observer = null;
  if (!reduceMotion && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
  }

  window.revealOnScroll = function (element, index) {
    if (!observer) return;
    element.classList.add("reveal");
    if (index) {
      element.style.setProperty(
        "--reveal-delay",
        Math.min(index, 4) * 0.08 + "s"
      );
    }
    observer.observe(element);
  };

  const selectors = [
    ".section-title",
    ".section-intro",
    ".definition-osteopathie-container",
    ".a-propos-container",
    ".osteopathie-preventive-container",
    ".services-container",
    ".tarif-card",
    ".services-note",
    ".deplacement-card",
    ".contact-card",
    ".temoignages .swiper",
    ".swiper-controls",
  ].join(",");

  document.querySelectorAll(selectors).forEach(function (element) {
    // évite d'animer deux fois un élément contenu dans un autre élément animé
    if (element.parentElement.closest(selectors)) return;
    const siblings = Array.prototype.filter.call(
      element.parentElement.children,
      function (child) {
        return child.matches(selectors);
      }
    );
    window.revealOnScroll(element, siblings.indexOf(element));
  });

  // Bouton « retour en haut »
  const scrollTop = document.querySelector(".scroll-top");
  if (scrollTop) {
    const toggleScrollTop = function () {
      scrollTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    toggleScrollTop();
  }
})();
