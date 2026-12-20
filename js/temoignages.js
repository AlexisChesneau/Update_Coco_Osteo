// Carrousel des témoignages (7 avis)
(function () {
  new Swiper(".temoignages .swiper", {
    slidesPerView: 1.25,
    spaceBetween: 16,
    centeredSlides: true,
    grabCursor: true,
    watchOverflow: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: {
      prevEl: ".temoignages .swiper-button-prev",
      nextEl: ".temoignages .swiper-button-next",
    },
    pagination: {
      el: ".temoignages .swiper-pagination",
      clickable: true,
    },
    a11y: {
      prevSlideMessage: "Témoignage précédent",
      nextSlideMessage: "Témoignage suivant",
      firstSlideMessage: "Premier témoignage",
      lastSlideMessage: "Dernier témoignage",
      paginationBulletMessage: "Aller au témoignage {{index}}",
      slideLabelMessage: "{{index}} / {{slidesLength}}",
    },
    breakpoints: {
      600: { slidesPerView: 2.2, spaceBetween: 20, centeredSlides: false },
      900: { slidesPerView: 3, spaceBetween: 24, centeredSlides: false },
      1200: { slidesPerView: 3, spaceBetween: 32, centeredSlides: false },
    },
  });
})();
