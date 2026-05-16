/* =========================================================
   Anniversary Neon Love — Premium 2026
   Pure JS interactivity
   ========================================================= */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------- Preloader -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const pre = $('#preloader');
    if (!pre) return;
    const start = Date.now();

    requestAnimationFrame(() => {
      const minDuration = 900;
      const elapsed = Date.now() - start;
      const wait = Math.max(0, minDuration - elapsed);

      setTimeout(() => {
        pre.classList.add('preloader--hide');
        setTimeout(() => pre.remove(), 650);
      }, wait);
    });
  });

  /* -------------------- Scroll reveal (IntersectionObserver) -------------------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------- Navbar hamburger -------------------- */
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $$('#mobileMenu a').forEach((a) => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -------------------- Dark mode toggle -------------------- */
  const themeToggle = $('#themeToggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      if (icon) icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);
  else applyTheme('dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  /* -------------------- Custom cursor -------------------- */
  const cursor = $('.cursor');
  const ring = $('.cursor-ring');
  const pointerFine = window.matchMedia('(pointer: fine)').matches;

  if (cursor && ring && !prefersReduced && pointerFine) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let x = mouseX;
    let y = mouseY;

    function move() {
      x += (mouseX - x) * 0.18;
      y += (mouseY - y) * 0.18;
      cursor.style.left = x + 'px';
      cursor.style.top = y + 'px';
      ring.style.left = x + 'px';
      ring.style.top = y + 'px';
      requestAnimationFrame(move);
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    requestAnimationFrame(move);

    const hoverables = ['button', 'a', 'input', 'textarea', 'label'];
    document.addEventListener(
      'pointerover',
      (ev) => {
        const t = ev.target;
        if (!t || !(t instanceof Element)) return;
        const tag = t.tagName.toLowerCase();
        if (hoverables.includes(tag) || t.closest(hoverables.join(','))) {
          ring.style.width = '46px';
          ring.style.height = '46px';
          ring.style.opacity = '0.85';
        }
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerout',
      () => {
        const size = getComputedStyle(document.documentElement).getPropertyValue('--cursorSize') || '34px';
        ring.style.width = size;
        ring.style.height = size;
        ring.style.opacity = '0.55';
      },
      { passive: true }
    );
  } else {
    if (cursor) cursor.style.display = 'none';
    if (ring) ring.style.display = 'none';
  }

  /* -------------------- Ripple effect (click) -------------------- */
  function spawnRipple(btn, x, y) {
    const ripple = btn.querySelector('.btn__ripple');
    if (!ripple) return;
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.opacity = '1';
    ripple.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 },
        { transform: 'translate(-50%,-50%) scale(4)', opacity: 1 }
      ],
      { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
    setTimeout(() => {
      ripple.style.opacity = '0';
    }, 520);
  }

  $$('button.btn, a.btn, .surprise-btn, .heart-pulse, .seg').forEach((el) => {
    el.addEventListener('pointerdown', (e) => {
      if (prefersReduced) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spawnRipple(el, x, y);
    });
  });

  /* -------------------- Music player -------------------- */
  const musicBtn = $('#musicBtn');
  const bgMusic = $('#bgMusic');

  // MUSIC multiple choice via URL (biar gampang)
  // Ganti URL lagu di bawah. Format: https://...
  // Pastikan CORS/hosting mengizinkan streaming audio.
  const MUSIC_TRACKS = [
    {
      title: 'Hidup Untuk Mu, Mati Tanpa Mu',
      artist: 'Noah',
      mp3: 'https://www.dropbox.com/scl/fi/0rj05owo8juzettvupm01/NOAH-Hidup-Untukmu-Mati-Tanpamu-Official-Audio-320-Kbps.mp3?rlkey=yhifqmxrltzd73agvb10p8ejf&st=mztz9gt7&dl=0'
    },
    {
      title: 'Kasih Putih',
      artist: 'Gleen Fredly',
      mp3: 'https://www.dropbox.com/scl/fi/gg7hrgyxawu8rcqsnsi78/Glenn-Fredly-Kasih-Putih-320-Kbps.mp3?rlkey=rr85l8gbvcstc7c3l0yr81wm9&st=bf2o0v0n&dl=0'
    },
    {
      title: 'Meskin Takkan Selalu Indah',
      artist: 'Adiw',
      mp3: 'https://www.dropbox.com/scl/fi/afiizijpqbypov8qyz1ld/Adiw-Meski-Takkan-Selalu-Indah-Official-Music-Video-320-Kbps.mp3?rlkey=u4opibnwh9mo2teme5uxzt9jt&st=ed8y85u9&dl=0'
    }
  ];

  function setMusicByIndex(trackIdx) {
    if (!bgMusic) return;
    const track = MUSIC_TRACKS[trackIdx] || MUSIC_TRACKS[0];
    if (!track || !track.mp3) return;

    // Set src langsung via JS (paling simpel utk URL)
    bgMusic.src = track.mp3;

    // Update UI judul/penyanyi jika ada
    const titleEl = document.querySelector('.music__title');
    const subEl = document.querySelector('.music__sub');
    if (titleEl) titleEl.textContent = track.title || 'Music';
    if (subEl) subEl.textContent = `${track.artist || ''} • streaming`; 

    // Reload apply src
    try { bgMusic.load(); } catch { /* ignore */ }
  }


  const musicIcon = $('#musicIcon');

  function setMusicPlaying(playing) {
    if (!musicIcon) return;
    musicIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
  }

  async function tryAutoplay() {
    if (!bgMusic) return;
    if (prefersReduced) return;
    try {
      bgMusic.volume = 0.8;
      await bgMusic.play();
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
  }

  // User gesture fallback
  document.addEventListener('pointerdown', () => {
    if (bgMusic && bgMusic.paused) tryAutoplay();
  }, { once: true });

  tryAutoplay();

  // Auto pilih lagu pertama yang ada (music1..music5)
  if (bgMusic) {
    let chosen = 0;
    for (let i = 0; i < MUSIC_TRACKS.length; i++) {
      const mp3 = `assets/music/${MUSIC_TRACKS[i]}.mp3`;
      // simple heuristic: set src, attempt play, if fails move next on next user gesture
      // We'll just set to first track; browser will handle missing files.
      // (keamanan: kita set trackIdx= i saat autoplay gagal)
      chosen = i;
      break;
    }
    setMusicByIndex(chosen);
  }

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', async () => {

      if (bgMusic.paused) {
        try {
          await bgMusic.play();
          setMusicPlaying(true);
        } catch {
          setMusicPlaying(false);
        }
      } else {
        bgMusic.pause();
        setMusicPlaying(false);
      }
    });
  }

  /* -------------------- Gallery: lightbox + slideshow -------------------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  const counter = $('#counter');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const closeBtn = $('#lightboxClose');
  const slideshowToggle = $('#slideshowToggle');
  const slideState = $('#slideState');
  const shuffleBtn = $('#shuffleBtn');

  let items = [];
  let currentIndex = 0;
  let slideshowOn = true;
  let slideTimer = null;

  function placeholderSvg(title) {
    const t = (title || 'Replace with your photo').replace(/</g, '<');
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop offset="0" stop-color="#ff4fd8" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#a855f7" stop-opacity="0.7"/>
      <stop offset="1" stop-color="#4f46e5" stop-opacity="0.4"/>
    </linearGradient>
    <filter id="b" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
  </defs>
  <rect width="1200" height="800" fill="url(#g)"/>
  <circle cx="260" cy="260" r="180" fill="rgba(255,255,255,0.25)" filter="url(#b)"/>
  <circle cx="860" cy="240" r="220" fill="rgba(255,79,216,0.30)" filter="url(#b)"/>
  <circle cx="650" cy="620" r="260" fill="rgba(168,85,247,0.25)" filter="url(#b)"/>
  <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="44" fill="rgba(255,255,255,0.85)">${t}</text>
</svg>`;
  }

  function collectGalleryItems() {
    const figures = $$('.masonry__item');
    items = figures.map((fig, idx) => {
      const img = $('img', fig);
      const captionText = $('figcaption span', fig)?.textContent?.trim() || `Moment ${idx + 1}`;
      const dataIndex = $('.lightbox-btn', fig)?.getAttribute('data-index');
      return {
        idx,
        imgSrc: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : `Moment ${idx + 1}`,
        caption: captionText,
        dataIndex: dataIndex ? Number(dataIndex) : idx
      };
    });
  }

  function openLightbox(index) {
    if (!items.length || !lightbox) return;
    currentIndex = (index + items.length) % items.length;
    const it = items[currentIndex];

    if (lightboxImg) {
      // If asset missing, use placeholder.
      const src = it.imgSrc || '';
      lightboxImg.src = src || ('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(placeholderSvg(it.caption)));
      lightboxImg.alt = it.alt;

      // If real image fails (404), fallback to placeholder.
      lightboxImg.onerror = () => {
        lightboxImg.onerror = null;
        lightboxImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(placeholderSvg(it.caption));
      };

      // Reduce perceived size during slideshow to cut load/render cost
      // (still uses same image file; just constrains display)
      lightboxImg.style.maxHeight = '68vh';
      lightboxImg.style.width = '100%';
      lightboxImg.style.objectFit = 'cover';
    }

    if (lightboxCaption) lightboxCaption.textContent = it.caption;
    if (counter) counter.textContent = `${currentIndex + 1} / ${items.length}`;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    stopSlideshow();
  }


  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (slideshowOn) startSlideshow();
  }

  function prev() { openLightbox(currentIndex - 1); }
  function next() { openLightbox(currentIndex + 1); }

  function startSlideshow() {
    if (!slideshowOn) return;
    stopSlideshow();
    slideTimer = setInterval(next, 4200);
  }

  function stopSlideshow() {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = null;
  }

  function shuffleGallery() {
    const figures = $$('.masonry__item');
    for (let i = figures.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [figures[i], figures[j]] = [figures[j], figures[i]];
    }

    const masonry = $('#masonry');
    if (masonry && figures.length) {
      figures.forEach((f) => masonry.appendChild(f));
    }

    collectGalleryItems();
  }

  collectGalleryItems();

  $$('.lightbox-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-index'));
      openLightbox(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  if (slideshowToggle && slideState) {
    slideshowToggle.addEventListener('click', () => {
      slideshowOn = !slideshowOn;
      slideState.textContent = slideshowOn ? 'ON' : 'OFF';
      slideshowOn ? startSlideshow() : stopSlideshow();
    });
  }

  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
      shuffleGallery();
      openLightbox(0);
    });
  }

  startSlideshow();

  /* -------------------- Love Letter typing + open effect -------------------- */
  const letterCard = $('.letter-card');
  const openLetterBtn = $('#openLetter');
  const typingText = $('#typingText');

  const typingMessages = [
    'Aku memilih kamu, lagi dan lagi…',
    'Di setiap gelap, aku tetap cari terangmu.',
    'Kalau cinta itu film, kamu adalah ending yang hangat.'
  ];

  let typingIndex = 0;
  let typingTimer = null;

  function startTyping() {
    if (!typingText) return;
    if (prefersReduced) {
      typingText.textContent = typingMessages[0];
      return;
    }

    const msg = typingMessages[typingIndex % typingMessages.length];
    typingIndex++;
    typingText.textContent = '';

    let i = 0;
    typingTimer = window.setInterval(() => {
      typingText.textContent += msg.charAt(i);
      i++;
      if (i >= msg.length) {
        window.clearInterval(typingTimer);
      }
    }, 28);
  }

  if (openLetterBtn && letterCard) {
    openLetterBtn.addEventListener('click', () => {
      letterCard.classList.toggle('is-open');
      if (letterCard.classList.contains('is-open')) startTyping();
    });
  }

  /* -------------------- Love click hearts floating -------------------- */
  const loveBtn = $('#loveBtn');
  const loveCount = $('#loveCount');
  const floatingVisuals = $('#floatingVisuals');
  let loveClicks = Number(loveCount?.textContent || '0');

  function spawnHeart(x, y) {
    if (!floatingVisuals) return;
    const heart = document.createElement('div');
    heart.style.position = 'absolute';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.transform = 'translate(-50%,-50%)';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1200';

    const size = 14 + Math.random() * 18;
    const hue = Math.random() > 0.5 ? 'rgba(255,79,216,1)' : 'rgba(168,85,247,1)';

    heart.innerHTML = `<i class="fa-solid fa-heart" style="font-size:${size}px; color:${hue}; text-shadow: 0 0 16px rgba(255,79,216,.55);"></i>`;
    floatingVisuals.appendChild(heart);

    const dx = (Math.random() - 0.5) * 80;
    const dy = -120 - Math.random() * 120;
    const rot = (Math.random() - 0.5) * 180;

    heart.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.9) rotate(0deg)', opacity: 0 },
        { opacity: 1 },
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(1.15) rotate(${rot}deg)`, opacity: 0 }
      ],
      { duration: 1200 + Math.random() * 600, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }
    );

    setTimeout(() => heart.remove(), 2000);
  }

  if (loveBtn && loveCount) {
    loveBtn.addEventListener('click', () => {
      loveClicks++;
      loveCount.textContent = loveClicks;

      const rect = loveBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      const n = prefersReduced ? 2 : 7;
      for (let i = 0; i < n; i++) {
        const jitterX = x + (Math.random() - 0.5) * 20;
        const jitterY = y + (Math.random() - 0.5) * 14;
        setTimeout(() => spawnHeart(jitterX, jitterY), i * 35);
      }
    });
  }

  /* -------------------- Countdown timer (realtime) -------------------- */
  const cdDays = $('#cdDays');
  const cdHours = $('#cdHours');
  const cdMinutes = $('#cdMinutes');
  const cdSeconds = $('#cdSeconds');

  // TODO: ganti tanggal ini sesuai anniversary kamu
  const ANNIVERSARY_DATE = '2026-12-25T00:00:00';

  function updateCountdown() {
    const target = new Date(ANNIVERSARY_DATE);
    const now = new Date();
    let diff = target.getTime() - now.getTime();
    if (diff < 0) diff = 0;

    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / (3600 * 24));
    const hours = Math.floor((sec % (3600 * 24)) / 3600);
    const minutes = Math.floor((sec % 3600) / 60);
    const seconds = sec % 60;

    if (cdDays) cdDays.textContent = String(days);
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMinutes) cdMinutes.textContent = String(minutes).padStart(2, '0');
    if (cdSeconds) cdSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -------------------- Surprise Modal + Confetti -------------------- */
  const surpriseBtn = $('#surpriseBtn');
  const surpriseModal = $('#surpriseModal');
  const modalClose = $('#modalClose');
  const modalBackdropCloseEls = $$('.modal__backdrop, [data-close="modal"]');
  const modalOk = $('#modalOk');
  const confettiEl = $('#confetti');

  function spawnConfetti(x, y, count) {
    if (!confettiEl) return;
    confettiEl.innerHTML = '';

    const colors = ['#ff4fd8', '#a855f7', '#7c3aed', '#22d3ee', '#ffffff'];
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      const size = 4 + Math.random() * 8;
      const color = colors[Math.floor(Math.random() * colors.length)];

      p.style.position = 'absolute';
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.background = color;
      p.style.opacity = '0.95';
      p.style.borderRadius = Math.random() > 0.5 ? '999px' : '3px';
      p.style.transform = 'translate(-50%,-50%)';

      const dx = (Math.random() - 0.5) * 360;
      const dy = -(80 + Math.random() * 260);
      const rot = (Math.random() - 0.5) * 720;
      const duration = 800 + Math.random() * 650;

      p.animate(
        [
          { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
          { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${rot}deg)`, opacity: 0.95 },
          { transform: `translate(-50%,-50%) translate(${dx * 0.7}px,${dy * 1.1}px) rotate(${rot * 1.2}deg)`, opacity: 0 }
        ],
        { duration, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }
      );

      frag.appendChild(p);
      setTimeout(() => p.remove(), duration + 40);
    }

    confettiEl.appendChild(frag);
  }

  function openModal() {
    if (!surpriseModal) return;
    surpriseModal.classList.add('is-open');
    surpriseModal.setAttribute('aria-hidden', 'false');

    if (!prefersReduced) {
      const rect = surpriseBtn ? surpriseBtn.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
      spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 140);
    }
  }

  function closeModal() {
    if (!surpriseModal) return;
    surpriseModal.classList.remove('is-open');
    surpriseModal.setAttribute('aria-hidden', 'true');
    if (confettiEl) confettiEl.innerHTML = '';
  }

  if (surpriseBtn) surpriseBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  modalBackdropCloseEls.forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && surpriseModal && surpriseModal.classList.contains('is-open')) closeModal();
  });

  // hero CTA opens modal
  $$('[data-open="surprise"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = $('#surpriseModal');
      if (m) openModal();
    });
  });

  /* -------------------- To top -------------------- */
  const toTop = $('#toTop');
  function onScroll() {
    if (!toTop) return;
    toTop.classList.toggle('is-show', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------------------- Footer year -------------------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

})();

