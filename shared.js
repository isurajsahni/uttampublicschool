/* ═══════════════════════════════════════════
   Uttam Public School — Shared Components
   ═══════════════════════════════════════════ */

// ── SVG Icons ──
const icons = {
  mail: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  phone: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  whatsapp: `<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm0 18.15h-.01c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.19 8.19 0 01-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 012.41 5.83c0 4.54-3.7 8.24-8.25 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z"/></svg>`,
};

// ── Navigation Pages ──
const navPages = [
  { label: 'Home', href: 'index.html' },
  { label: 'About', href: 'about.html' },
  { label: 'Academics', href: 'academics.html' },
  { label: 'Admissions', href: 'admissions.html' },
  { label: 'Facilities', href: 'facilities.html' },
  { label: 'Gallery', href: 'gallery.html' },
  { label: 'Faculty', href: 'faculty.html' },
  { label: 'News', href: 'news.html' },
  { label: 'Contact', href: 'contact.html' },
];

// ── Determine active page ──
function getActivePage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path;
}

// ── Render Top Bar ──
function renderTopbar() {
  const el = document.getElementById('site-topbar');
  if (!el) return;
  el.className = 'topbar';
  el.innerHTML = `
    <div class="container">
      <div class="topbar-side">
        <div class="topbar-item">${icons.mail} <a href="mailto:uttampublicschool@yahoo.com">uttampublicschool@yahoo.com</a></div>
        <div class="topbar-item">${icons.phone} <a href="tel:09417887796">094178 87796</a></div>
      </div>
      <div class="topbar-side">
        <div class="topbar-item">${icons.pin} Roop Nagar, Dhandra Road, Ludhiana</div>
      </div>
    </div>`;
}

// ── Render Navbar ──
function renderNavbar() {
  const el = document.getElementById('site-navbar');
  if (!el) return;
  el.className = 'navbar';
  el.id = 'navbar';
  const active = getActivePage();
  const linksHtml = navPages.map(p =>
    `<li><a href="${p.href}" class="${active === p.href ? 'active' : ''}">${p.label}</a></li>`
  ).join('') + `<li class="nav-mobile-cta"><a href="admissions.html" class="btn btn--lime">Apply Now <span class="btn-arrow">${icons.arrow}</span></a></li>`;

  el.innerHTML = `
    <div class="container">
      <a href="index.html" class="nav-logo">
        <div class="nav-logo-icon">ਉ</div>
        <div class="nav-logo-text">Uttam Public School<small>ਉੱਤਮ ਪਬਲਿਕ ਹਾਈ ਸਕੂਲ</small></div>
      </a>
      <ul class="nav-links" id="navLinks">${linksHtml}</ul>
      <div class="nav-cta">
        <a href="admissions.html" class="btn btn--lime">Apply Now <span class="btn-arrow">${icons.arrow}</span></a>
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="nav-overlay" id="navOverlay"></div>`;

  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');

  function closeMenu() {
    links.classList.remove('open');
    toggle.classList.remove('active');
    overlay.classList.remove('active');
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    overlay.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  toggle.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Scroll effect
  window.addEventListener('scroll', () => {
    el.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ── Render Footer ──
function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.className = 'footer';
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Uttam Public High School</h3>
          <p class="tagline">ਉੱਤਮ ਸਿੱਖਿਆ, ਉੱਤਮ ਭਵਿੱਖ</p>
          <p>Empowering young minds with quality education, strong values, and a nurturing environment in the heart of Ludhiana since over two decades.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="academics.html">Academics</a></li>
            <li><a href="admissions.html">Admissions</a></li>
            <li><a href="facilities.html">Facilities</a></li>
            <li><a href="gallery.html">Gallery</a></li>
          </ul>
        </div>
        <div>
          <h4>Information</h4>
          <ul class="footer-links">
            <li><a href="faculty.html">Faculty &amp; Staff</a></li>
            <li><a href="news.html">News &amp; Events</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="#">Mandatory Disclosure</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <div class="footer-contact-item">
            <div class="footer-contact-icon">${icons.pin}</div>
            <div>Roop Nagar, Galli No.10,<br>Dhandra Road, Near Basant Avenue,<br>Ludhiana, Punjab 141013</div>
          </div>
          <div class="footer-contact-item">
            <div class="footer-contact-icon">${icons.phone}</div>
            <div><a href="tel:09417887796">094178 87796</a></div>
          </div>
          <div class="footer-contact-item">
            <div class="footer-contact-icon">${icons.mail}</div>
            <div><a href="mailto:uttampublicschool@yahoo.com">uttampublicschool@yahoo.com</a></div>
          </div>
        </div>
      </div>
      <div class="footer-map">
        <div class="footer-map-head">
          <h4>${icons.pin} Find Us on the Map</h4>
          <a href="https://www.google.com/maps/search/?api=1&query=Uttam+Public+High+School+Dhandra+Road+Ludhiana+Punjab+141013" target="_blank" rel="noopener">Get Directions ${icons.arrow}</a>
        </div>
        <div class="footer-map-frame">
          <iframe
            title="Location of Uttam Public High School on Google Maps"
            src="https://www.google.com/maps?q=Uttam%20Public%20High%20School%2C%20Dhandra%20Road%2C%20Ludhiana%2C%20Punjab%20141013&output=embed"
            loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Uttam Public High School. All rights reserved.</span>
        <span>Affiliated to Punjab School Education Board (PSEB)</span>
      </div>
    </div>`;
}

// ── Scroll Reveal ──
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

// ── Counter Animation ──
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '+';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current + suffix;
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

// ── Floating WhatsApp button ──
function renderWhatsApp() {
  if (document.querySelector('.wa-float')) return;
  const number = '919417887796';
  const msg = encodeURIComponent("Hello! I'd like to know more about admissions at Uttam Public High School.");
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = `https://wa.me/${number}?text=${msg}`;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with us on WhatsApp');
  a.innerHTML = `${icons.whatsapp}<span class="wa-float-label">Chat with us</span>`;
  document.body.appendChild(a);
}

// ── Hero background-image slider ──
function initHeroSlider() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const slides = Array.from(hero.querySelectorAll('.hero-slide'));
  if (slides.length < 2) return;

  const dotsWrap = document.getElementById('heroDots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL = 4000;

  // Preload each slide image so transitions don't flash
  slides.forEach(s => {
    const m = /url\(["']?(.*?)["']?\)/.exec(s.style.backgroundImage);
    if (m) { const img = new Image(); img.src = m[1]; }
  });

  let index = slides.findIndex(s => s.classList.contains('is-active'));
  if (index < 0) { index = 0; slides[0].classList.add('is-active'); }

  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hero-dot' + (i === index ? ' is-active' : '');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Show slide ${i + 1}`);
    b.addEventListener('click', () => { go(i); restart(); });
    if (dotsWrap) dotsWrap.appendChild(b);
    return b;
  });

  function go(next) {
    next = (next + slides.length) % slides.length;
    if (next === index) return;
    slides[index].classList.remove('is-active');
    if (dots[index]) dots[index].classList.remove('is-active');
    index = next;
    slides[index].classList.add('is-active');
    if (dots[index]) dots[index].classList.add('is-active');
  }

  let timer = null;
  function start() { if (!reduce && timer === null) timer = setInterval(() => go(index + 1), INTERVAL); }
  function stop() { if (timer !== null) { clearInterval(timer); timer = null; } }
  function restart() { stop(); start(); }

  // Pause while hovering or when the tab is hidden
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

  start();
}

// ── Init All ──
function initShared() {
  renderTopbar();
  renderNavbar();
  renderFooter();
  renderWhatsApp();
  initReveal();
  initCounters();
  initHeroSlider();
}

document.addEventListener('DOMContentLoaded', initShared);
