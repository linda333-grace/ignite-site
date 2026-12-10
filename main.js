/**
 * IGNITE EDUCATION INNOVATION - INTERACTIVE ENGINE
 * Features:
 * - Bidirectional scroll reveal & reverse animations
 * - Header scroll glassmorphism effect
 * - Responsive mobile drawer menu
 * - Hero carousel slider
 * - High-definition gallery lightbox with keyboard & swipe navigation
 * - Gallery category filtering
 * - Video stories modal player
 * - Animated metrics count-up
 * - Leaflet OpenStreetMap interactive headquarters map
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 0. PRELOADER WITH LOGO (First Visit to Index Page Only)
  // =========================================================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    let hasSeenPreloader = false;
    try {
      hasSeenPreloader = sessionStorage.getItem('ignite_preloader_seen');
    } catch (e) {}

    if (hasSeenPreloader) {
      preloader.remove();
    } else {
      const dismissPreloader = () => {
        preloader.classList.add('fade-out');
        try {
          sessionStorage.setItem('ignite_preloader_seen', 'true');
        } catch (e) {}
        setTimeout(() => {
          if (preloader.parentNode) preloader.remove();
        }, 550);
      };

      if (document.readyState === 'complete') {
        setTimeout(dismissPreloader, 800);
      } else {
        window.addEventListener('load', () => setTimeout(dismissPreloader, 600));
        setTimeout(dismissPreloader, 1200);
      }
    }
  }

  // =========================================================================
  // 1. BIDIRECTIONAL SCROLL REVEAL & REVERSE
  // =========================================================================
  const animatedElements = document.querySelectorAll(
    '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale'
  );

  if ('IntersectionObserver' in window && animatedElements.length > 0) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // When element enters viewport, animate in
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          // When element leaves viewport (scrolling up or down), reverse smoothly!
          // Only reverse if the element is below the viewport or sufficiently out of view
          const rect = entry.target.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.15 || rect.bottom < -50) {
            entry.target.classList.remove('is-visible');
          }
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => scrollObserver.observe(el));
  } else {
    // Fallback for older browsers
    animatedElements.forEach(el => el.classList.add('is-visible'));
  }

  // Dynamic Parallax Floating effect on scroll
  const parallaxItems = document.querySelectorAll('[data-parallax]');
  if (parallaxItems.length > 0) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      parallaxItems.forEach(item => {
        const speed = parseFloat(item.getAttribute('data-parallax')) || 0.1;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (window.innerHeight / 2 - rect.top) * speed;
          item.style.transform = `translateY(${offset}px)`;
        }
      });
    }, { passive: true });
  }

  // =========================================================================
  // 2. HEADER SCROLL & MOBILE DRAWER
  // =========================================================================
  const header = document.querySelector('.global-header');
  const handleHeaderScroll = () => {
    if (!header) return;
    const isScrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', isScrolled);
    document.body.classList.toggle('has-scrolled', isScrolled);
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile drawer
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');

  let mobileNavClose = null;
  if (mobileNav && !mobileNav.querySelector('.mobile-nav-close')) {
    mobileNavClose = document.createElement('button');
    mobileNavClose.type = 'button';
    mobileNavClose.className = 'mobile-nav-close';
    mobileNavClose.setAttribute('aria-label', 'Close mobile menu');
    mobileNavClose.innerHTML = '<span aria-hidden="true">&times;</span>';
    mobileNav.prepend(mobileNavClose);
  } else if (mobileNav) {
    mobileNavClose = mobileNav.querySelector('.mobile-nav-close');
  }

  function openMobileNav() {
    if (hamburgerBtn) hamburgerBtn.classList.add('active');
    if (mobileNav) mobileNav.classList.add('active');
    if (mobileNavOverlay) mobileNavOverlay.classList.add('active');
    if (hamburgerBtn) {
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      hamburgerBtn.setAttribute('aria-label', 'Close mobile menu');
    }
    if (mobileNav) mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (mobileNavClose) {
      window.setTimeout(() => mobileNavClose.focus(), 120);
    }
  }

  function closeMobileNav() {
    const wasOpen = mobileNav && mobileNav.classList.contains('active');
    if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    if (mobileNav) mobileNav.classList.remove('active');
    if (mobileNavOverlay) mobileNavOverlay.classList.remove('active');
    if (hamburgerBtn) {
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.setAttribute('aria-label', 'Open navigation menu');
    }
    if (mobileNav) mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (wasOpen && hamburgerBtn) hamburgerBtn.focus();
  }

  if (hamburgerBtn) {
    hamburgerBtn.setAttribute('aria-controls', 'mobileNav');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }
  if (mobileNav) mobileNav.setAttribute('aria-hidden', 'true');
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
      closeMobileNav();
    }
  });

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileNav && mobileNav.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', closeMobileNav);
  }

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // =========================================================================
  // 3. HERO CAROUSEL SLIDER (for pages with .hero-slide)
  // =========================================================================
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length > 0) {
    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));

      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      showSlide(currentSlide + 1);
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        clearInterval(slideTimer);
        showSlide(idx);
        slideTimer = setInterval(nextSlide, 7000);
      });
    });

    slideTimer = setInterval(nextSlide, 7000);

    // Pause on hover over hero controls
    const heroControls = document.querySelector('.hero-control');
    if (heroControls) {
      heroControls.addEventListener('mouseenter', () => clearInterval(slideTimer));
      heroControls.addEventListener('mouseleave', () => {
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, 7000);
      });
    }

    window.switchHero = showSlide;
  }

  // =========================================================================
  // 4. ANIMATED METRIC COUNTERS
  // =========================================================================
  const counters = document.querySelectorAll('[data-counter-target]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-counter-target'), 10);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800; // ms
          const stepTime = 25;
          const totalSteps = duration / stepTime;
          let currentStep = 0;

          const counterInterval = setInterval(() => {
            currentStep++;
            const progress = currentStep / totalSteps;
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.round(target * easeOutProgress);
            el.textContent = `${prefix}${currentVal.toLocaleString()}${suffix}`;

            if (currentStep >= totalSteps) {
              clearInterval(counterInterval);
              el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
            }
          }, stepTime);

          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // =========================================================================
  // 5. GALLERY CATEGORY FILTERING & LIGHTBOX MODAL
  // =========================================================================
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');

  // Filter functionality
  if (filterBtns.length > 0 && galleryCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-filter');

        galleryCards.forEach(card => {
          const cardCat = card.getAttribute('data-category') || '';
          if (category === 'all' || cardCat.includes(category)) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Lightbox Modal Setup
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  let activeVisibleCards = [];

  function updateVisibleCards() {
    activeVisibleCards = galleryCards.filter(c => c.style.display !== 'none');
  }

  function openLightbox(index) {
    if (!lightbox || activeVisibleCards.length === 0) return;
    currentGalleryIndex = (index + activeVisibleCards.length) % activeVisibleCards.length;
    const card = activeVisibleCards[currentGalleryIndex];

    const imgEl = card.querySelector('img');
    const fullSrc = card.getAttribute('data-full-src') || (imgEl ? imgEl.getAttribute('src') : '');
    const title = card.getAttribute('data-title') || (card.querySelector('.gallery-card-title')?.textContent || 'Ignite Impact');
    const caption = card.getAttribute('data-caption') || (card.querySelector('.gallery-card-caption')?.textContent || '');

    if (lightboxImg) {
      lightboxImg.style.opacity = '0';
      lightboxImg.src = fullSrc;
      lightboxImg.onload = () => {
        lightboxImg.style.transition = 'opacity 0.3s ease';
        lightboxImg.style.opacity = '1';
      };
    }

    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCounter) lightboxCounter.textContent = `Photo ${currentGalleryIndex + 1} of ${activeVisibleCards.length}`;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function nextLightbox() {
    openLightbox(currentGalleryIndex + 1);
  }

  function prevLightbox() {
    openLightbox(currentGalleryIndex - 1);
  }

  // Card click triggers
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      updateVisibleCards();
      const idx = activeVisibleCards.indexOf(card);
      if (idx !== -1) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextLightbox(); });
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevLightbox(); });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation for lightbox
  window.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
  });

  // Touch Swipe for mobile lightbox
  let touchStartX = 0;
  let touchEndX = 0;
  if (lightbox) {
    lightbox.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) nextLightbox();
      if (touchEndX - touchStartX > 50) prevLightbox();
    }, { passive: true });
  }

  // =========================================================================
  // 6. VIDEO STORIES MODAL PLAYER
  // =========================================================================
  const videoModal = document.getElementById('videoModal');
  const videoModalClose = document.getElementById('videoModalClose');
  const videoPlayerContainer = document.getElementById('videoPlayerContainer');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalDesc = document.getElementById('videoModalDesc');

  function openVideoModal(title, desc, videoSrc, isEmbed) {
    if (!videoModal) return;
    if (videoModalTitle) videoModalTitle.textContent = title;
    if (videoModalDesc) videoModalDesc.textContent = desc;

    if (videoPlayerContainer) {
      if (isEmbed) {
        videoPlayerContainer.innerHTML = `
          <iframe src="${videoSrc}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        `;
      } else {
        videoPlayerContainer.innerHTML = `
          <video controls autoplay playsinline style="width:100%; height:100%; object-fit:cover; border-radius:12px;">
            <source src="${videoSrc}" type="video/mp4">
            Your browser does not support HTML5 video.
          </video>
        `;
      }
    }

    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove('active');
    if (videoPlayerContainer) videoPlayerContainer.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (videoModal && videoModal.classList.contains('active') && e.key === 'Escape') {
      closeVideoModal();
    }
  });

  // Attach video card triggers
  document.querySelectorAll('.story-video-card, .video-play-trigger').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-video-title') || 'Ignite Story of Impact';
      const desc = card.getAttribute('data-video-desc') || 'Transformative journey of learning and opportunity in Northern Uganda.';
      const videoSrc = card.getAttribute('data-video-url') || '';
      const isEmbed = card.getAttribute('data-is-embed') === 'true';
      openVideoModal(title, desc, videoSrc, isEmbed);
    });
  });

  // =========================================================================
  // 7. LEAFLET HEADQUARTERS MAP INITIALIZATION
  // =========================================================================
  const mapElement = document.getElementById('leafletMap');
  if (mapElement && typeof L !== 'undefined') {
    // Coordinates for Plot 29 Gulu Avenue, Gulu City, Northern Uganda
    const guluLat = 2.7747;
    const guluLng = 32.2990;

    const map = L.map('leafletMap', {
      center: [guluLat, guluLng],
      zoom: 15,
      scrollWheelZoom: false
    });

    // Clean, high-performance OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    // Custom branded SVG pin icon
    const igniteIcon = L.divIcon({
      className: 'custom-ignite-pin',
      html: `
        <div style="
          background: #E85D1A;
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(232,93,26,0.5);
          border: 3px solid white;
        ">
          <span style="transform: rotate(45deg); font-weight: 800; font-family: 'Space Grotesk', sans-serif; font-size: 16px;">I</span>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 44],
      popupAnchor: [0, -42]
    });

    const marker = L.marker([guluLat, guluLng], { icon: igniteIcon }).addTo(map);

    const popupContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 6px; max-width: 250px;">
        <h4 style="font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700; color: #1B3B50; margin-bottom: 4px;">Ignite Education Innovation</h4>
        <p style="font-size: 12.5px; color: #3B5E75; margin-bottom: 8px; line-height: 1.4;">
          <strong>Plot 29, Gulu Avenue</strong><br>
          (Above Cynibel Supermarket)<br>
          Gulu City, Northern Uganda
        </p>
        <div style="font-size: 11.5px; color: #6B8C9E; margin-bottom: 10px;">
          Office Hours: Mon - Fri: 8:30 AM - 5:30 PM
        </div>
        <a href="https://maps.google.com/?q=Gulu+Avenue+Gulu+City+Uganda" target="_blank" 
           style="display: inline-block; background: #E85D1A; color: white; padding: 6px 14px; border-radius: 20px; font-size: 11px; font-weight: 600; text-decoration: none; text-transform: uppercase; letter-spacing: 0.05em;">
          Get Directions
        </a>
      </div>
    `;

    marker.bindPopup(popupContent).openPopup();
  }

  // =========================================================================
  // 8. INTERACTIVE TRACK SWITCHER (for divisions / homepage)
  // =========================================================================
  window.activateTrack = function(id, btn) {
    document.querySelectorAll('.track-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.track-btn').forEach(b => b.classList.remove('active'));
    const panel = document.getElementById(id);
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');
  };

});
