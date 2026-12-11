document.addEventListener("DOMContentLoaded", function () {
  const breakpoint = window.matchMedia('(max-width: 1025px)');
  const artistList = document.querySelector('.artist-list');
  const galleries = Array.from(document.querySelectorAll('.gallery-box'));
  const closeGallery = document.querySelector('.gallery-close');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-close');

  function showGallery(index) {
    galleries.forEach((gallery, galleryIndex) => {
      gallery.style.display = galleryIndex === index ? 'flex' : 'none';
      gallery.scrollTop = 0;
      gallery.scrollLeft = 0;
    });
    document.querySelectorAll('.artist-button').forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });

    if (breakpoint.matches) {
      artistList.hidden = true;
      closeGallery.hidden = false;
    }
  }

  function showArtistList() {
    galleries.forEach((gallery) => { gallery.style.display = 'none'; });
    document.querySelectorAll('.artist-button').forEach((button) => button.setAttribute('aria-pressed', 'false'));
    artistList.hidden = false;
    closeGallery.hidden = true;
  }

  document.querySelectorAll('.artist-button').forEach((button) => {
    button.addEventListener('click', () => showGallery(Number(button.dataset.gallery) - 1));
    button.addEventListener('mouseenter', () => {
      if (!breakpoint.matches) showGallery(Number(button.dataset.gallery) - 1);
    });
  });

  closeGallery.addEventListener('click', showArtistList);
  menuToggle.addEventListener('click', () => {
    document.querySelector('.site-nav').style.height = '100vh';
    menuToggle.hidden = true;
    menuClose.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
  });
  menuClose.addEventListener('click', () => {
    document.querySelector('.site-nav').style.height = '3vh';
    menuClose.hidden = true;
    menuToggle.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'false');
  });

  function syncLayout() {
    if (breakpoint.matches) {
      showArtistList();
    } else {
      artistList.hidden = false;
      closeGallery.hidden = true;
      showGallery(0);
    }
  }

  breakpoint.addEventListener('change', syncLayout);
  syncLayout();
});
