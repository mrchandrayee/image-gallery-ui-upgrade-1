(() => {
  const images = [
    {id:"mountain-lake",title:"Mountain Lake",src:"images/mountain-lake.jpg"},
    {id:"midnight-ocean",title:"Midnight Ocean",src:"images/midnight-ocean.jpg"},
    {id:"forest-road",title:"Forest Road",src:"images/forest-road.jpg"},
    {id:"riverside",title:"Riverside",src:"images/riverside.jpg"},
    {id:"green-hills",title:"Green Hills",src:"images/green-hills.jpg"},
    {id:"snow-mountain",title:"Snow Mountain",src:"images/snow-mountain.jpg"}
  ];
  const lightbox = document.getElementById("lightbox");
  const preview = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  let activeIndex = 0;
  let lastFocus = null;

  function showImage(index) {
    activeIndex = (index + images.length) % images.length;
    const item = images[activeIndex];
    preview.src = item.src;
    preview.alt = item.title;
    caption.textContent = item.title;
  }
  function openLightbox(id) {
    const index = images.findIndex(item => item.id === id);
    if (index < 0) return;
    lastFocus = document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll(".basic-image").forEach(button => {
    button.addEventListener("click", () => openLightbox(button.dataset.image));
  });
  document.querySelectorAll(".gallery-item").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest(".fav-btn")) return;
      openLightbox(card.dataset.image);
    });
  });
  document.querySelectorAll(".fav-btn").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      const active = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!active));
      button.textContent = active ? "♡" : "♥";
      button.setAttribute("aria-label", `${active ? "Add" : "Remove"} ${button.closest(".gallery-item").querySelector("h3").textContent} ${active ? "to" : "from"} favorites`);
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeIndex - 1);
    if (event.key === "ArrowRight") showImage(activeIndex + 1);
  });
  document.getElementById("explore-gallery").addEventListener("click", () => {
    document.querySelector(".premium-gallery").scrollIntoView({behavior:"smooth",block:"center"});
  });
})();
