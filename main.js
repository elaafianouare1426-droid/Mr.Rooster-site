/* ══════════════════════════════════════════
   Mr.Rooster — main.js
   Shared JavaScript for all 4 pages
   ══════════════════════════════════════════ */

/* ── Scroll Reveal ── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseFloat(entry.target.style.transitionDelay || 0) * 1000;
      setTimeout(() => entry.target.classList.add('up'), delay);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.sr, .sr-l, .sr-r').forEach(el => io.observe(el));

/* ── Navbar scroll effect ── */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ── Mobile menu toggle ── */
function toggleMob() {
  document.getElementById('mob-menu').classList.toggle('open');
  document.getElementById('mob-toggle').classList.toggle('open');
}

/* ── Language dropdown toggle ── */
function toggleLang() {
  document.getElementById('lang-sw').classList.toggle('open');
}

/* Close lang dropdown when clicking outside */
document.addEventListener('click', (e) => {
  const sw = document.getElementById('lang-sw');
  if (sw && !e.target.closest('#lang-sw')) {
    sw.classList.remove('open');
  }
});

/* ══════════════════════════════════════════
   LANGUAGE ENGINE
   Supports: Arabic (RTL), English, French
   Saves preference to localStorage
   ══════════════════════════════════════════ */
const LANGS = {
  ar: { dir: 'rtl', flag: '🇸🇦', code: 'AR', sub: 'البيض المخصب والكتاكيت' },
  en: { dir: 'ltr', flag: '🇬🇧', code: 'EN', sub: 'Fertilized Eggs & Chicks'  },
  fr: { dir: 'ltr', flag: '🇫🇷', code: 'FR', sub: 'Œufs Fécondés & Poussins'  },
};

function setLang(lang) {
  const t = LANGS[lang];
  if (!t) return;

  /* 1. Direction & lang attribute */
  const html = document.getElementById('html-root') || document.documentElement;
  html.setAttribute('dir', t.dir);
  html.setAttribute('lang', lang);

  /* 2. Navbar badge */
  const cf = document.getElementById('cf');
  const cl = document.getElementById('cl');
  const ns = document.getElementById('nav-sub');
  if (cf) cf.textContent = t.flag;
  if (cl) cl.textContent = t.code;
  if (ns) ns.textContent = t.sub;

  /* 3. Mark active lang option */
  document.querySelectorAll('.lang-opt').forEach(o => {
    o.classList.toggle('active', o.dataset.lang === lang);
  });

  /* 4. Mobile lang buttons */
  document.querySelectorAll('.mob-lang-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.includes(t.code));
  });

  /* 5. Translate all [data-{lang}] elements */
  document.querySelectorAll(`[data-${lang}]`).forEach(el => {
    const val = el.getAttribute(`data-${lang}`);
    if (val !== null) el.innerHTML = val;
  });

  /* 6. Close all menus */
  const lsw  = document.getElementById('lang-sw');
  const mmenu = document.getElementById('mob-menu');
  const mtog  = document.getElementById('mob-toggle');
  if (lsw)   lsw.classList.remove('open');
  if (mmenu) mmenu.classList.remove('open');
  if (mtog)  mtog.classList.remove('open');

  /* 7. Update process panel if on process page */
  if (typeof updateProcessPanel === 'function') {
    updateProcessPanel(lang);
  }

  /* 8. Save preference */
  localStorage.setItem('mr_lang', lang);
}

/* ── Restore saved language on page load ── */
(function initLang() {
  const saved = localStorage.getItem('mr_lang') || 'en';
  setLang(saved);
})();

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Services page filter ── */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      document.querySelectorAll('.svc-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
      });
      document.querySelectorAll('.sec-label').forEach(label => {
        label.style.display = cat === 'all' ? 'flex' : 'none';
      });
    });
  });
})();
