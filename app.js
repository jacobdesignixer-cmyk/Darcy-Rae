/* =========================================================================
   Photography by Darcy Rae — Interactive Scroll & Gallery Engine
   All 40 real portfolio photos + verbatim content
   ========================================================================= */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HERO_SLIDES = [
  { name: 'Misty Forest Guardians', place: 'Western North Carolina' },
  { name: 'Blue Ridge Horizons', place: 'Western North Carolina' },
  { name: 'Golden Dock Reflection', place: 'Flat Rock, NC' },
  { name: 'Sunlit Woodland Quiet', place: 'Western North Carolina' }
];

const SHOWCASE_ITEMS = [
  {
    index: '01',
    title: 'Misty Forest',
    subtitle: 'Natural Light · Woodland Serenity',
    desc: 'Deep in the quiet emerald canopy of Western North Carolina, filtered morning mist transforms familiar woodland trails into timeless fine-art stages for your dog’s true spirit.',
    caption: '“Capturing the quiet majesty of two border collies in tall misty pines.”',
    src: 'assets/images/p04.jpg',
    alt: 'Two black and white border collies in a misty tall-tree forest'
  },
  {
    index: '02',
    title: 'Waterfall Wonder',
    subtitle: 'Wild Waters · Moss & Stone',
    desc: 'Balanced on mossy boulders beneath cascading Appalachian falls, every droplet and expression is framed with patience, natural ease, and rich tonal depth.',
    caption: '“Timeless portraits where your dog feels completely at home in nature.”',
    src: 'assets/images/p02.jpg',
    alt: 'Black-and-white border collie lying on a mossy rock in front of a waterfall'
  },
  {
    index: '03',
    title: 'Blue Ridge Views',
    subtitle: 'Sweeping Vistas · Open Air',
    desc: 'High above the valley where golden-hour light washes over distant ridges, we celebrate the adventure and freedom you share with your companion.',
    caption: '“Border collie overlooking the sweeping Blue Ridge Mountains.”',
    src: 'assets/images/p07.jpg',
    alt: 'Border collie overlooking Blue Ridge Mountain views'
  },
  {
    index: '04',
    title: 'Coastal Glow',
    subtitle: 'Sunset Docks · Calm Waters',
    desc: 'When the evening sky melts into warm amber and deep slate, quiet lakeside docks and sandy shorelines turn every glance into a glowing heirloom.',
    caption: '“English cocker spaniel bathed in sunset light on a quiet dock.”',
    src: 'assets/images/p22.jpg',
    alt: 'English cocker spaniel sunset on dock'
  },
  {
    index: '05',
    title: 'Autumn Passage',
    subtitle: 'Warm Foliage · Storybook Trails',
    desc: 'Crisp autumn color and weathered wooden bridges create rich painterly backdrops tailored to highlight your companion’s warmth and individuality.',
    caption: '“Brittany spaniel pausing on a wooden bridge framed by autumn color.”',
    src: 'assets/images/p40.jpg',
    alt: 'White-and-orange Brittany spaniel standing on a wooden bridge with autumn foliage'
  }
];

/* All 40 real portfolio images from photographybydarcyrae.mypixieset.com */
const PORTFOLIO = [
  { src: 'assets/images/p01.jpg', cat: 'water', title: 'Spaniel by the Falls', wide: false },
  { src: 'assets/images/p02.jpg', cat: 'water', title: 'Mossy Waterfall Portrait', wide: false },
  { src: 'assets/images/p03.jpg', cat: 'forest', title: 'Sunlit Woodland Calm', wide: false },
  { src: 'assets/images/p04.jpg', cat: 'forest', title: 'Misty Forest Border Collies', wide: false },
  { src: 'assets/images/p07.jpg', cat: 'mountains', title: 'Blue Ridge Mountain Views', wide: true },
  { src: 'assets/images/p05.jpg', cat: 'water', title: 'Quiet Riverbank Study', wide: false },
  { src: 'assets/images/p06.jpg', cat: 'portraits', title: 'Warm Golden Study', wide: false },
  { src: 'assets/images/p08.jpg', cat: 'forest', title: 'Woodland Stillness', wide: false },
  { src: 'assets/images/p09.jpg', cat: 'portraits', title: 'Soulful Gaze', wide: false },
  { src: 'assets/images/p10.png', cat: 'forest', title: 'Deep Forest Light', wide: false },
  { src: 'assets/images/p11.jpg', cat: 'portraits', title: 'Bushra — Studio in Nature', wide: false },
  { src: 'assets/images/p14.png', cat: 'portraits', title: 'Fine-Art Portrait', wide: true },
  { src: 'assets/images/p12.jpg', cat: 'mountains', title: 'Mountain Trail Companion', wide: false },
  { src: 'assets/images/p13.jpg', cat: 'forest', title: 'Emerald Canopy', wide: false },
  { src: 'assets/images/p15.jpg', cat: 'forest', title: 'Dappled Morning Trail', wide: false },
  { src: 'assets/images/p16.jpg', cat: 'water', title: 'Border Collie on the Beach', wide: false },
  { src: 'assets/images/p17.png', cat: 'portraits', title: 'Timeless Expression', wide: false },
  { src: 'assets/images/p18.jpg', cat: 'mountains', title: 'Open Field Light', wide: false },
  { src: 'assets/images/p19.jpg', cat: 'forest', title: 'Shadows & Pine', wide: false },
  { src: 'assets/images/p20.jpg', cat: 'portraits', title: 'Natural Elegance', wide: false },
  { src: 'assets/images/p21.jpg', cat: 'mountains', title: 'Ridge Adventure', wide: true },
  { src: 'assets/images/p22.jpg', cat: 'water', title: 'English Cocker Spaniel Sunset Dock', wide: false },
  { src: 'assets/images/p23.jpg', cat: 'portraits', title: 'Golden Light Study', wide: false },
  { src: 'assets/images/p24.jpg', cat: 'forest', title: 'Enchanted Path', wide: false },
  { src: 'assets/images/p25.jpg', cat: 'water', title: 'Shoreline Reflection', wide: false },
  { src: 'assets/images/p26.jpg', cat: 'mountains', title: 'Autumn Horizon', wide: false },
  { src: 'assets/images/p27.jpg', cat: 'portraits', title: 'Warmth & Trust', wide: false },
  { src: 'assets/images/p28.jpg', cat: 'forest', title: 'Among the Pines', wide: true },
  { src: 'assets/images/p29.jpg', cat: 'water', title: 'Waterfront Serenity', wide: false },
  { src: 'assets/images/p30.jpg', cat: 'portraits', title: 'Quiet Character', wide: false },
  { src: 'assets/images/p31.jpg', cat: 'mountains', title: 'Evening Trail', wide: false },
  { src: 'assets/images/p32.png', cat: 'portraits', title: 'Koda', wide: false },
  { src: 'assets/images/p33.jpg', cat: 'forest', title: 'Whispering Woods', wide: false },
  { src: 'assets/images/p34.jpg', cat: 'water', title: 'Golden Waters', wide: false },
  { src: 'assets/images/p35.jpg', cat: 'portraits', title: 'Nova Scotia Duck Tolling Puppy', wide: true },
  { src: 'assets/images/p36.jpg', cat: 'mountains', title: 'Highland Light', wide: false },
  { src: 'assets/images/p37.jpg', cat: 'water', title: 'Coastal Evening', wide: false },
  { src: 'assets/images/p38.jpg', cat: 'forest', title: 'Filtered Sunbeams', wide: false },
  { src: 'assets/images/p39.jpg', cat: 'portraits', title: 'Noor', wide: false },
  { src: 'assets/images/p40.jpg', cat: 'mountains', title: 'Autumn Bridge Portrait', wide: true }
];

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxZoomBtn = document.getElementById('lightboxZoomBtn');

let currentFilter = 'all';
let visibleItems = [...PORTFOLIO];
let currentLightboxIdx = 0;

/* -------------------------------------------------------------------------
   1. Hero Slider & Ambient Mist Particles
   ------------------------------------------------------------------------- */
(function initHero() {
  const slides = document.querySelectorAll('.hero__slide');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const counter = document.getElementById('heroCounter');
  const slideName = document.getElementById('heroSlideName');
  const slidePlace = document.querySelector('.hero__slide-place');
  let active = 0;
  let timer;

  function showSlide(i) {
    active = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === active));
    counter.textContent = `0${active + 1} / 0${slides.length}`;
    slideName.textContent = HERO_SLIDES[active].name;
    slidePlace.textContent = HERO_SLIDES[active].place;
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(active + 1), 6500);
  }

  prevBtn.addEventListener('click', () => { showSlide(active - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { showSlide(active + 1); startAuto(); });
  startAuto();

  // Subtle floating dust/sunlit mist particles on hero canvas
  if (REDUCED_MOTION) return;
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  function createParticles() {
    const count = Math.min(55, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.12 - Math.random() * 0.22,
      a: 0.14 + Math.random() * 0.42
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 205, 150, ${p.a})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  resize();
  createParticles();
  tick();
  window.addEventListener('resize', () => { resize(); createParticles(); });
})();

/* -------------------------------------------------------------------------
   2. Featured Showcase Slider (Resident Evil Village character slider feel)
   ------------------------------------------------------------------------- */
(function initShowcase() {
  const backdrop = document.getElementById('showcaseBackdrop');
  const titleEl = document.getElementById('showcaseTitle');
  const subtitleEl = document.getElementById('showcaseSubtitle');
  const descEl = document.getElementById('showcaseDesc');
  const captionEl = document.getElementById('showcaseCaption');
  const indexEl = document.getElementById('showcaseIndex');
  const mainImg = document.getElementById('showcaseMainImg');
  const frame = document.getElementById('showcaseFrame');
  const thumbsWrap = document.getElementById('showcaseThumbs');
  const avatarsWrap = document.getElementById('showcaseAvatars');
  const openBtn = document.getElementById('showcaseOpenBtn');
  let active = 0;

  SHOWCASE_ITEMS.forEach((item, idx) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = `showcase__thumb${idx === 0 ? ' is-active' : ''}`;
    thumb.setAttribute('aria-label', `Select ${item.title}`);
    thumb.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy" />`;
    thumb.addEventListener('click', () => setShowcase(idx));
    thumbsWrap.appendChild(thumb);

    const avatar = document.createElement('button');
    avatar.type = 'button';
    avatar.className = `showcase__avatar${idx === 0 ? ' is-active' : ''}`;
    avatar.setAttribute('aria-label', `View ${item.title}`);
    avatar.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy" />`;
    avatar.addEventListener('click', () => setShowcase(idx));
    avatarsWrap.appendChild(avatar);
  });

  function setShowcase(idx) {
    active = idx;
    const item = SHOWCASE_ITEMS[idx];
    frame.classList.add('is-changing');
    backdrop.style.backgroundImage = `url('${item.src}')`;

    thumbsWrap.querySelectorAll('.showcase__thumb').forEach((el, i) => el.classList.toggle('is-active', i === idx));
    avatarsWrap.querySelectorAll('.showcase__avatar').forEach((el, i) => el.classList.toggle('is-active', i === idx));

    setTimeout(() => {
      mainImg.src = item.src;
      mainImg.alt = item.alt;
      titleEl.textContent = item.title;
      subtitleEl.textContent = item.subtitle;
      descEl.textContent = item.desc;
      captionEl.textContent = item.caption;
      indexEl.textContent = item.index;
      frame.classList.remove('is-changing');
    }, 180);
  }

  backdrop.style.backgroundImage = `url('${SHOWCASE_ITEMS[0].src}')`;
  openBtn.addEventListener('click', () => {
    const item = SHOWCASE_ITEMS[active];
    const portfolioIdx = visibleItems.findIndex(p => p.src === item.src);
    if (portfolioIdx >= 0) {
      openLightbox(portfolioIdx);
    } else {
      openSingleLightbox(item.src, item.alt);
    }
  });
})();

/* -------------------------------------------------------------------------
   3. Render 40-Image Scroll-Zoom Portfolio Gallery
   ------------------------------------------------------------------------- */
function renderGallery(filter = 'all') {
  currentFilter = filter;
  visibleItems = filter === 'all' ? [...PORTFOLIO] : PORTFOLIO.filter(p => p.cat === filter);
  galleryGrid.innerHTML = '';

  visibleItems.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `gallery-item${item.wide && filter === 'all' ? ' is-wide' : ''}`;
    btn.setAttribute('aria-label', `Open ${item.title} in full view`);
    const num = String(idx + 1).padStart(2, '0');
    btn.innerHTML = `
      <img class="gallery-item__img" src="${item.src}" alt="${item.title}" loading="${idx < 4 ? 'eager' : 'lazy'}" />
      <div class="gallery-item__overlay">
        <span class="gallery-item__title">${item.title}</span>
        <span class="gallery-item__index">${num} / ${String(visibleItems.length).padStart(2, '0')}</span>
      </div>
    `;
    btn.addEventListener('click', () => openLightbox(idx));
    galleryGrid.appendChild(btn);
  });

  scheduleScrollEffects();
}

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    renderGallery(tab.dataset.filter);
  });
});

document.querySelectorAll('.layout-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.layout-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    galleryGrid.classList.remove('is-editorial', 'is-cinematic', 'is-sheet');
    galleryGrid.classList.add(`is-${btn.dataset.layout}`);
    scheduleScrollEffects();
  });
});

/* Location strip clicks jump straight to filtered portfolio */
document.querySelectorAll('[data-filter-jump]').forEach(card => {
  card.addEventListener('click', () => {
    const targetFilter = card.dataset.filterJump;
    const tab = document.querySelector(`.filter-tab[data-filter="${targetFilter}"]`);
    if (tab) tab.click();
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
  });
});

/* -------------------------------------------------------------------------
   4. Scroll-Driven Zoom Engine (Works smoothly in every browser!)
   ------------------------------------------------------------------------- */
const topProgressBar = document.getElementById('topProgressBar');
const sideRailFill = document.getElementById('sideRailFill');
const siteHeader = document.getElementById('siteHeader');
const heroMedia = document.getElementById('heroMedia');
const heroContent = document.getElementById('heroContent');

let ticking = false;
function updateScrollEffects() {
  ticking = false;
  const scrollY = window.scrollY;
  const vh = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight - vh;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

  if (topProgressBar) topProgressBar.style.width = `${pct}%`;
  if (sideRailFill) sideRailFill.style.height = `${pct}%`;
  if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollY > 40);

  if (REDUCED_MOTION) return;

  // Hero scroll-zoom parallax
  if (scrollY < vh * 1.3 && heroMedia && heroContent) {
    const progress = scrollY / vh;
    heroMedia.style.transform = `scale(${1 + progress * 0.14}) translateY(${progress * 55}px)`;
    heroContent.style.transform = `translateY(${progress * 70}px)`;
    heroContent.style.opacity = `${Math.max(0, 1 - progress * 1.25)}`;
  }

  // Smooth per-image scroll zoom inside the Portfolio gallery!
  const items = galleryGrid.querySelectorAll('.gallery-item');
  for (let i = 0; i < items.length; i++) {
    const rect = items[i].getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > vh + 120) continue;
    // Normalized 0 (entering bottom) -> 1 (exiting top)
    const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const zoom = 1.0 + p * 0.22; // Smooth continuous zoom-in as you scroll!
    const shift = (0.5 - p) * 24;
    const img = items[i].firstElementChild;
    if (img) {
      img.style.setProperty('--scroll-zoom', zoom.toFixed(4));
      img.style.setProperty('--scroll-shift', `${shift.toFixed(1)}px`);
    }
  }
}

function scheduleScrollEffects() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateScrollEffects);
  }
}

window.addEventListener('scroll', scheduleScrollEffects, { passive: true });
window.addEventListener('resize', scheduleScrollEffects, { passive: true });

/* Reveal animations & active section spy */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

const sectionIds = ['home', 'showcase', 'about', 'portfolio', 'experience', 'testimonials', 'contact'];
const railItems = document.querySelectorAll('.side-rail__item');
const navLinks = document.querySelectorAll('.primary-nav__link');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    railItems.forEach(item => item.classList.toggle('is-active', item.dataset.section === id));
    navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObserver.observe(el);
});

/* -------------------------------------------------------------------------
   5. Lightbox Modal (<dialog>) with Keyboard & Click-to-Zoom
   ------------------------------------------------------------------------- */
function openLightbox(idx) {
  currentLightboxIdx = (idx + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentLightboxIdx];
  lightboxImg.classList.remove('is-zoomed');
  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCaption.textContent = item.title;
  lightboxCounter.textContent = `${String(currentLightboxIdx + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;
  if (!lightbox.open) lightbox.showModal();
}

function openSingleLightbox(src, alt) {
  const match = visibleItems.findIndex(p => p.src === src);
  if (match >= 0) {
    openLightbox(match);
    return;
  }
  lightboxImg.classList.remove('is-zoomed');
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = alt;
  lightboxCounter.textContent = '01 / 01';
  if (!lightbox.open) lightbox.showModal();
}

function closeLightbox() {
  lightboxImg.classList.remove('is-zoomed');
  if (lightbox.open) lightbox.close();
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.querySelector('[data-close-lightbox]').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => openLightbox(currentLightboxIdx - 1));
document.getElementById('lightboxNext').addEventListener('click', () => openLightbox(currentLightboxIdx + 1));

function toggleLightboxZoom() {
  lightboxImg.classList.toggle('is-zoomed');
}
lightboxImg.addEventListener('click', toggleLightboxZoom);
lightboxZoomBtn.addEventListener('click', toggleLightboxZoom);

lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') openLightbox(currentLightboxIdx - 1);
  if (e.key === 'ArrowRight') openLightbox(currentLightboxIdx + 1);
  if (e.key === 'Escape') closeLightbox();
});

// About strip buttons open lightbox
document.querySelectorAll('[data-lightbox-src]').forEach(btn => {
  btn.addEventListener('click', () => openSingleLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxAlt));
});

/* -------------------------------------------------------------------------
   6. Locations Horizontal Carousel, Mobile Nav, Contact Form & Back to Top
   ------------------------------------------------------------------------- */
const locTrack = document.getElementById('locationsTrack');
document.getElementById('locPrev').addEventListener('click', () => {
  locTrack.scrollBy({ left: -300, behavior: 'smooth' });
});
document.getElementById('locNext').addEventListener('click', () => {
  locTrack.scrollBy({ left: 300, behavior: 'smooth' });
});

const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
primaryNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Session inquiry buttons pre-fill contact form interest dropdown
document.querySelectorAll('.inquire-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const select = document.getElementById('contactInterest');
    if (select) select.value = btn.dataset.interest;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('contactName').focus(), 600);
  });
});

// Contact form validation & feedback
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  if (!name || !email || !message) {
    formStatus.textContent = 'Please complete your name, email address, and message.';
    return;
  }
  formStatus.textContent = `Thank you, ${name}! Your message has been prepared for Darcy Rae. She will reply as soon as she is able.`;
  contactForm.reset();
});

document.getElementById('toTopBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Initial render
renderGallery('all');
updateScrollEffects();
