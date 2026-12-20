// Carrousel d'accueil (3 images) : fondu, flèches et points de navigation
(function () {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  new Splide("#image-carousel", {
    type: "fade",
    rewind: true,
    speed: 1000,
    autoplay: !prefersReducedMotion,
    interval: 4000,
    pauseOnHover: true,
    pauseOnFocus: true,
    arrows: true,
    pagination: true,
    easing: "ease-in-out",
    i18n: {
      prev: "Image précédente",
      next: "Image suivante",
      first: "Aller à la première image",
      last: "Aller à la dernière image",
      slideX: "Aller à l’image %s",
      pageX: "Aller à l’image %s",
      play: "Lancer le défilement",
      pause: "Mettre en pause le défilement",
    },
  }).mount();
})();
