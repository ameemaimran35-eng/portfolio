/* ===========================
   AMEEMA IMRAN — PORTFOLIO JS
   =========================== */

/* ─── NAVBAR SCROLL EFFECT ─── */
const nav = document.getElementById('nav');
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ─── MOBILE NAV TOGGLE ─── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── SMOOTH SCROLL FOR ALL ANCHOR LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── INTERSECTION OBSERVER — REVEAL ELEMENTS ─── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.style.getPropertyValue('--i')
          ? parseFloat(el.style.getPropertyValue('--i')) * 100
          : 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ─── SKILL BAR ANIMATION ─── */
const skillFills = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = el.getAttribute('data-w');
        // Small delay so it fires after card reveal
        setTimeout(() => {
          el.style.width = target + '%';
        }, 300);
        barObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.4 }
);
skillFills.forEach(el => barObserver.observe(el));

/* ─── HERO NAME LINE-BY-LINE ANIMATION ─── */
document.querySelectorAll('.hero-name .inner').forEach((el, i) => {
  el.style.transform = 'translateY(110%)';
  el.style.opacity = '0';
  el.style.transition = 'transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.9s ease';
  setTimeout(() => {
    el.style.transform = 'translateY(0)';
    el.style.opacity = '1';
  }, 200 + i * 150);
});

/* ─── STAGGERED HERO REVEAL ─── */
document.querySelectorAll('.hero .reveal').forEach((el, i) => {
  el.style.transitionDelay = `${0.3 + i * 0.12}s`;
  setTimeout(() => el.classList.add('visible'), 100 + i * 120);
});

/* ─── CURSOR GLOW EFFECT (desktop only) ─── */
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    pointer-events:none;
    position:fixed;
    width:400px;
    height:400px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(200,169,126,0.07) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    z-index:9999;
    transition:top 0.6s ease, left 0.6s ease;
    top:-200px; left:-200px;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ─── ACTIVE NAV LINK ON SCROLL ─── */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');
function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        navLinksAll.forEach(l => l.style.color = '');
        link.style.color = 'var(--accent)';
      }
    }
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });

/* ─── PROJECT CARD TILT (subtle) ─── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => card.style.transition = '', 500);
  });
  card.style.transformStyle = 'preserve-3d';
  card.style.willChange = 'transform';
});

/* ─── YEAR AUTO-UPDATE IN FOOTER ─── */
const footerYear = document.querySelector('.footer p');
if (footerYear) {
  const yr = new Date().getFullYear();
  footerYear.textContent = `© ${yr} Ameema Imran — All Rights Reserved`;
}
/* ─── CONTACT FORM VALIDATION ─── */
(function () {
  const form      = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    fname:    { el: document.getElementById('fname'),    err: document.getElementById('fname-error') },
    femail:   { el: document.getElementById('femail'),   err: document.getElementById('femail-error') },
    fsubject: { el: document.getElementById('fsubject'), err: document.getElementById('fsubject-error') },
    fmessage: { el: document.getElementById('fmessage'), err: document.getElementById('fmessage-error') },
  };
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const charCount   = document.getElementById('charCount');
  const MAX_CHARS   = 500;

  /* ── Rules ── */
  const rules = {
    fname: v => {
      if (!v) return 'Name is required.';
      if (v.length < 2) return 'Name must be at least 2 characters.';
      if (!/^[a-zA-Z\s'-]+$/.test(v)) return 'Name can only contain letters, spaces, hyphens or apostrophes.';
      return '';
    },
    femail: v => {
      if (!v) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.';
      return '';
    },
    fsubject: v => {
      if (!v) return 'Subject is required.';
      if (v.length < 3) return 'Subject must be at least 3 characters.';
      if (v.length > 100) return 'Subject must be under 100 characters.';
      return '';
    },
    fmessage: v => {
      if (!v) return 'Message is required.';
      if (v.length < 10) return 'Message must be at least 10 characters.';
      if (v.length > MAX_CHARS) return `Message must be under ${MAX_CHARS} characters.`;
      return '';
    },
  };

  /* ── Show/clear error ── */
  function showError(key, msg) {
    const { el, err } = fields[key];
    el.classList.remove('valid');
    el.classList.toggle('error', !!msg);
    err.textContent = msg;
    err.classList.toggle('show', !!msg);
  }
  function showValid(key) {
    const { el, err } = fields[key];
    el.classList.remove('error');
    el.classList.add('valid');
    err.textContent = '';
    err.classList.remove('show');
  }

  /* ── Validate single field ── */
  function validateField(key) {
    const val = fields[key].el.value.trim();
    const msg = rules[key](val);
    if (msg) { showError(key, msg); return false; }
    showValid(key);
    return true;
  }

  /* ── Real-time: validate on blur, clear on focus ── */
  Object.keys(fields).forEach(key => {
    const { el } = fields[key];
    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => {
      // Clear error while user is typing (re-validate only on blur)
      if (el.classList.contains('error')) validateField(key);
      if (el.classList.contains('valid')) validateField(key);
    });
  });

  /* ── Character counter for textarea ── */
  fields.fmessage.el.addEventListener('input', () => {
    const len = fields.fmessage.el.value.length;
    charCount.textContent = `${len} / ${MAX_CHARS}`;
    charCount.classList.toggle('near',   len >= MAX_CHARS * 0.8 && len < MAX_CHARS);
    charCount.classList.toggle('at-max', len >= MAX_CHARS);
  });

  /* ── Submit ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Validate all fields
    const valid = Object.keys(fields).map(k => validateField(k)).every(Boolean);
    if (!valid) {
      // Focus first error field
      const firstErr = Object.keys(fields).find(k => fields[k].el.classList.contains('error'));
      if (firstErr) fields[firstErr].el.focus();
      return;
    }

    // Simulate send (replace with real API call)
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    formSuccess.classList.remove('show');

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      formSuccess.classList.add('show');
      form.reset();
      charCount.textContent = `0 / ${MAX_CHARS}`;
      charCount.classList.remove('near', 'at-max');
      Object.keys(fields).forEach(k => {
        fields[k].el.classList.remove('valid', 'error');
        fields[k].err.classList.remove('show');
      });
    }, 1500);
  });
})();
