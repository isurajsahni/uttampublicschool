/* ═══════════════════════════════════════════
   Uttam Public School — Shared Components
   ═══════════════════════════════════════════ */

// ── SVG Icons ──
const icons = {
  mail: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  phone: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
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

// ── Init All ──
function initShared() {
  renderTopbar();
  renderNavbar();
  renderFooter();
  initReveal();
  initCounters();
}

document.addEventListener('DOMContentLoaded', initShared);
