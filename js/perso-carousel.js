
(function () {

  // ─── Define images per room ───────────────────────────────────────────────
  // Add or remove image paths for each room as needed
  var roomData = {
    apt2: {
      title: "Appartement 2 Chambres",
      images: [
        "images/RETOUCHER/APPARTEMENT_2_CHAMBRE/main.jpg",
        "images/RETOUCHER/APPARTEMENT_2_CHAMBRE/1.jpg",
        "images/RETOUCHER/APPARTEMENT_2_CHAMBRE/2.jpg",
        "images/RETOUCHER/APPARTEMENT_2_CHAMBRE/3.jpg",
        "images/RETOUCHER/APPARTEMENT_2_CHAMBRE/4.jpg"
      ]
    },
    apt3: {
      title: "Appartement 3 Chambres",
      images: [
        "images/RETOUCHER/APPARTEMENT 3 CHAMBRES/main.jpg",
        "images/RETOUCHER/APPARTEMENT 3 CHAMBRES/1.jpg",
        "images/RETOUCHER/APPARTEMENT 3 CHAMBRES/2.jpg",
        "images/RETOUCHER/APPARTEMENT 3 CHAMBRES/3.jpg",
        "images/RETOUCHER/APPARTEMENT 3 CHAMBRES/4.jpg"
      ]
    },
    minisuite: {
      title: "Minie Suite",
      images: [
        "images/RETOUCHER/MINIE SUITE/main.jpg",
        "images/RETOUCHER/MINIE SUITE/1.jpg",
        "images/RETOUCHER/MINIE SUITE/2.jpg",
        "images/RETOUCHER/MINIE SUITE/3.jpg",
        "images/RETOUCHER/MINIE SUITE/4.jpg"
      ]
    }
  };

  // ─── State ────────────────────────────────────────────────────────────────
  var currentIndex = 0;
  var currentImages = [];

  // ─── Elements ─────────────────────────────────────────────────────────────
  var modal      = document.getElementById('roomGalleryModal');
  var carousel   = document.getElementById('roomCarousel');
  var dots       = document.getElementById('carouselDots');
  var thumbs     = document.getElementById('carouselThumbs');
  var titleEl    = document.getElementById('roomModalTitle');
  var btnClose   = document.getElementById('closeRoomModal');
  var btnPrev    = document.getElementById('carouselPrev');
  var btnNext    = document.getElementById('carouselNext');

  // ─── Build Carousel ───────────────────────────────────────────────────────
  function buildCarousel(images) {
    carousel.innerHTML = '';
    dots.innerHTML     = '';
    thumbs.innerHTML   = '';

    images.forEach(function (src, i) {

      // Main slide
      var slide = document.createElement('div');
      slide.className = 'room-slide';
      slide.style.cssText = [
        'display:' + (i === 0 ? 'block' : 'none'),
        'text-align:center'
      ].join(';');

      var img = document.createElement('img');
      img.src = src;
      img.alt = 'Room image ' + (i + 1);
      img.style.cssText = [
        'max-height:480px',
        'max-width:100%',
        'border-radius:4px',
        'object-fit:cover',
        'margin:0 auto',
        'box-shadow:0 4px 24px rgba(0,0,0,0.5)'
      ].join(';');
      slide.appendChild(img);
      carousel.appendChild(slide);

      // Dot
      var dot = document.createElement('span');
      dot.style.cssText = [
        'display:inline-block',
        'width:10px', 'height:10px',
        'border-radius:50%',
        'margin:0 4px',
        'cursor:pointer',
        'background:' + (i === 0 ? '#fff' : 'rgba(255,255,255,0.35)'),
        'transition:background .2s'
      ].join(';');
      dot.setAttribute('data-index', i);
      dot.addEventListener('click', function () { goTo(+this.getAttribute('data-index')); });
      dots.appendChild(dot);

      // Thumbnail
      var thumb = document.createElement('img');
      thumb.src = src;
      thumb.style.cssText = [
        'width:70px', 'height:50px',
        'object-fit:cover',
        'border-radius:3px',
        'cursor:pointer',
        'opacity:' + (i === 0 ? '1' : '0.5'),
        'border:2px solid ' + (i === 0 ? '#fff' : 'transparent'),
        'transition:opacity .2s, border-color .2s'
      ].join(';');
      thumb.setAttribute('data-index', i);
      thumb.addEventListener('click', function () { goTo(+this.getAttribute('data-index')); });
      thumbs.appendChild(thumb);
    });
  }

  // ─── Navigate ─────────────────────────────────────────────────────────────
  function goTo(index) {
    var slides   = carousel.querySelectorAll('.room-slide');
    var dotEls   = dots.querySelectorAll('span');
    var thumbEls = thumbs.querySelectorAll('img');

    slides[currentIndex].style.display   = 'none';
    dotEls[currentIndex].style.background = 'rgba(255,255,255,0.35)';
    thumbEls[currentIndex].style.opacity  = '0.5';
    thumbEls[currentIndex].style.borderColor = 'transparent';

    currentIndex = (index + currentImages.length) % currentImages.length;

    slides[currentIndex].style.display   = 'block';
    dotEls[currentIndex].style.background = '#fff';
    thumbEls[currentIndex].style.opacity  = '1';
    thumbEls[currentIndex].style.borderColor = '#fff';
  }

  // ─── Open Modal ───────────────────────────────────────────────────────────
  function openModal(roomKey) {
    var room = roomData[roomKey];
    if (!room) return;

    currentImages = room.images;
    currentIndex  = 0;
    titleEl.textContent = room.title;

    buildCarousel(room.images);

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  // ─── Close Modal ──────────────────────────────────────────────────────────
  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // ─── Event Listeners ──────────────────────────────────────────────────────
  btnClose.addEventListener('click', closeModal);
  btnPrev.addEventListener('click', function () { goTo(currentIndex - 1); });
  btnNext.addEventListener('click', function () { goTo(currentIndex + 1); });

  // Close when clicking dark backdrop
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  // Close with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft')  goTo(currentIndex - 1);
    if (e.key === 'ArrowRight') goTo(currentIndex + 1);
  });

  // Trigger open from any .open-room-gallery link
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.open-room-gallery');
    if (trigger) {
      e.preventDefault();
      openModal(trigger.getAttribute('data-room'));
    }
  });

})();