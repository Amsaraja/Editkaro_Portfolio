const filterBtns = document.querySelectorAll(".filter-btn");
const videoCards = document.querySelectorAll(".video-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    videoCards.forEach(card => {
      card.style.display =
        filter === "all" || card.classList.contains(filter) ? "block" : "none";
    });
  });
});

// Lightbox functionality
const lightbox = document.getElementById("lightbox");
const lightboxVideo = document.getElementById("lightbox-video");
const closeBtn = document.querySelector(".close");

videoCards.forEach(card => {
  const vid = card.querySelector("video");
  card.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxVideo.src = vid.getAttribute("src");
    lightboxVideo.play();
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
  lightboxVideo.pause();
  lightboxVideo.src = "";
});

// Smooth scroll for navbar links with offset for sticky header
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const section = document.querySelector(href);
      if (section) {
        const header = document.querySelector('header');
        const headerHeight = header ? header.offsetHeight : 0;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
        window.scrollTo({ top: sectionTop, behavior: 'smooth' });
      }
    }
  });
});