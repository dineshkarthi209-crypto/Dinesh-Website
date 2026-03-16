/* ================================================================
   PORTFOLIO — script.js
   Aurora Dark Portfolio — Interactive Layer
   ================================================================ */

'use strict';

/* ──────────────────────────────────────────────────────────────
   PRELOADER
   ────────────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const pl = document.getElementById('preloader');
  if (pl) {
    setTimeout(() => pl.classList.add('hide'), 700);
  }
});

/* ──────────────────────────────────────────────────────────────
   THEME (Dark / Light)
   ────────────────────────────────────────────────────────────── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('pf-theme', t);
  if (themeIcon) themeIcon.className = t === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
}

// Initialise
const savedTheme = localStorage.getItem('pf-theme') || 'dark';
setTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}

/* ──────────────────────────────────────────────────────────────
   NAVBAR — scroll behaviour & active link
   ────────────────────────────────────────────────────────────── */
const nav = document.getElementById('mainNav');

function handleScroll() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 60);
  // Back-to-top
  const btt = document.getElementById('backTop');
  if (btt) btt.classList.toggle('visible', window.scrollY > 500);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // run once

// Set active nav link based on current page
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link[data-page]').forEach(a => {
  if (a.dataset.page === currentPage) a.classList.add('active');
});

/* ──────────────────────────────────────────────────────────────
   BACK TO TOP
   ────────────────────────────────────────────────────────────── */
const btt = document.getElementById('backTop');
if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ──────────────────────────────────────────────────────────────
   SCROLL REVEAL — IntersectionObserver
   ────────────────────────────────────────────────────────────── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('revealed');
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

/* ──────────────────────────────────────────────────────────────
   SKILL BARS — animate on reveal
   ────────────────────────────────────────────────────────────── */
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const fill = e.target.querySelector('.skill-fill');
    if (fill) fill.style.width = fill.dataset.w + '%';
    skillObs.unobserve(e.target);
  });
}, { threshold: 0.4 });

document.querySelectorAll('.skill-card').forEach(c => skillObs.observe(c));

/* ──────────────────────────────────────────────────────────────
   ANIMATED COUNTERS
   ────────────────────────────────────────────────────────────── */
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let curr = 0;
    const dur = 1600;
    const step = target / (dur / 16);
    const tick = () => {
      curr = Math.min(curr + step, target);
      el.textContent = Math.round(curr) + suffix;
      if (curr < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-counter]').forEach(el => counterObs.observe(el));

/* ──────────────────────────────────────────────────────────────
   TYPING EFFECT
   ────────────────────────────────────────────────────────────── */
const typedEl = document.getElementById('typed');
if (typedEl) {
  const words = JSON.parse(typedEl.dataset.words || '["Developer"]');
  let wi = 0, ci = 0, del = false;

  const tick = () => {
    const word = words[wi];
    if (!del) {
      typedEl.textContent = word.slice(0, ++ci);
      if (ci === word.length) { del = true; setTimeout(tick, 2000); return; }
    } else {
      typedEl.textContent = word.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(tick, del ? 55 : 95);
  };
  tick();
}

/* ──────────────────────────────────────────────────────────────
   RIPPLE EFFECT on buttons
   ────────────────────────────────────────────────────────────── */
document.addEventListener('click', e => {
  const btn = e.target.closest('.ripple-host');
  if (!btn) return;
  const r = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.className = 'ripple-wave';
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
});

/* ──────────────────────────────────────────────────────────────
   SERVICE CHIPS (contact page)
   ────────────────────────────────────────────────────────────── */
document.querySelectorAll('.service-chip').forEach(chip => {
  chip.addEventListener('click', () => chip.classList.toggle('selected'));
});

/* ──────────────────────────────────────────────────────────────
   CONTACT FORM VALIDATION
   ────────────────────────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const validate = (field) => {
    const val = field.value.trim();
    const err = field.closest('.form-field-wrap').querySelector('.field-error');
    let ok = true;

    if (!val) {
      ok = false;
      if (err) { err.textContent = 'This field is required.'; err.classList.add('show'); }
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      ok = false;
      if (err) { err.textContent = 'Please enter a valid email.'; err.classList.add('show'); }
    } else {
      if (err) err.classList.remove('show');
    }

    field.classList.toggle('err', !ok);
    field.classList.toggle('ok', ok);
    return ok;
  };

  contactForm.querySelectorAll('.form-field[required]').forEach(f => {
    f.addEventListener('blur', () => validate(f));
    f.addEventListener('input', () => { if (f.classList.contains('err')) validate(f); });
  });

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let allOk = true;
    contactForm.querySelectorAll('.form-field[required]').forEach(f => { if (!validate(f)) allOk = false; });
    if (!allOk) return;

    // Simulate send
    const btn = contactForm.querySelector('.submit-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending…';

    setTimeout(() => {
      contactForm.classList.add('d-none');
      const success = document.getElementById('formSuccess');
      if (success) success.classList.add('show');
    }, 1800);
  });
}

/* ──────────────────────────────────────────────────────────────
   PORTFOLIO CRUD (localStorage)
   ────────────────────────────────────────────────────────────── */
const STORAGE_KEY = 'aurora_portfolio_projects';

// ── Default seed data ──
const defaultProjects = [
  {
    id: 1, title: 'Luminary — SaaS Dashboard',
    category: 'web',
    desc: 'End-to-end SaaS analytics platform with real-time data pipelines, custom chart builder, and multi-tenant architecture.',
    tech: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80'
  },
  {
    id: 2, title: 'Forma — Brand Identity',
    category: 'design',
    desc: 'Complete visual identity system for a luxury skincare brand — logo, packaging, typography, and brand guidelines.',
    tech: ['Figma', 'Illustrator', 'Photoshop'],
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=80'
  },
  {
    id: 3, title: 'Velo — Fitness Tracker',
    category: 'app',
    desc: 'AI-powered fitness companion with personalised workouts, nutrition tracking, wearable integration, and social challenges.',
    tech: ['Flutter', 'Firebase', 'TensorFlow Lite'],
    img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=700&q=80'
  },
  {
    id: 4, title: 'Strata — E-Commerce',
    category: 'web',
    desc: 'Headless commerce storefront with sub-second page loads, AI recommendations, and 99.9% uptime SLA.',
    tech: ['Next.js', 'Stripe', 'Sanity', 'Vercel'],
    img: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=700&q=80'
  },
  {
    id: 5, title: 'Ether — UI Component Kit',
    category: 'design',
    desc: '300+ production-ready design tokens and components for Figma and code, built for scale and accessibility.',
    tech: ['Figma', 'Storybook', 'Tailwind'],
    img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700&q=80'
  },
  {
    id: 6, title: 'Pulse — Social Platform',
    category: 'app',
    desc: 'Creator-first social network with short-form video, monetisation tools, live rooms, and a content recommendation engine.',
    tech: ['React Native', 'GraphQL', 'AWS', 'Redis'],
    img: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=700&q=80'
  }
];

// ── Helpers ──
function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function saveProjects(p) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

// ── Init only on portfolio page ──
if (document.getElementById('projectsGrid')) {
  let projects = loadProjects() || (saveProjects(defaultProjects), defaultProjects);
  let lastDeleted = null;
  let undoTimer   = null;

  const grid         = document.getElementById('projectsGrid');
  const emptyMsg     = document.getElementById('emptyState');
  const addModal     = new bootstrap.Modal(document.getElementById('projectModal'));
  const previewModal = new bootstrap.Modal(document.getElementById('previewModal'));

  /* ── Render ── */
  function render(filter = 'all') {
    const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    grid.innerHTML = '';

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" id="emptyState" data-reveal="zoom">
          <i class="bi bi-folder2-open"></i>
          <h5 style="font-family:var(--font-serif);font-weight:700;margin-bottom:.4rem">No Projects Yet</h5>
          <p style="color:var(--clr-text3);font-size:.9rem">Click the <strong>+</strong> button to add your first project.</p>
        </div>`;
      revealObs.observe(grid.querySelector('[data-reveal]'));
      return;
    }

    list.forEach((p, i) => {
      const col = document.createElement('div');
      col.innerHTML = `
        <div class="glass proj-card" data-reveal="up" data-delay="${Math.min(i % 3 + 1, 6)}" data-id="${p.id}">
          <div class="proj-img">
            <img src="${p.img}" alt="${p.title}" loading="lazy"
              onerror="this.src='https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80'">
            <span class="proj-cat-badge">${p.category}</span>
            <div class="proj-overlay">
              <button class="btn-ghost" style="padding:.4rem 1rem;font-size:.8rem" onclick="openPreview(${p.id})">
                <i class="bi bi-eye"></i> Preview
              </button>
            </div>
          </div>
          <div class="proj-body">
            <div class="proj-title">${p.title}</div>
            <div class="proj-desc">${p.desc}</div>
            <div class="tech-tags">${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            <div class="proj-actions">
              <button class="proj-btn" onclick="openPreview(${p.id})"><i class="bi bi-eye"></i> View</button>
              <button class="proj-btn" onclick="openEdit(${p.id})"><i class="bi bi-pencil"></i> Edit</button>
              <button class="proj-btn danger" onclick="deleteProject(${p.id})"><i class="bi bi-trash3"></i> Delete</button>
            </div>
          </div>
        </div>`;
      grid.appendChild(col.firstElementChild);
      revealObs.observe(col.firstElementChild);
    });
  }

  /* ── Filter ── */
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      render(this.dataset.filter);
    });
  });

  /* ── FAB — open Add modal ── */
  document.getElementById('fabAdd')?.addEventListener('click', () => {
    document.getElementById('modalHeading').textContent = 'New Project';
    document.getElementById('pForm').reset();
    document.getElementById('imgPreviewWrap').style.display = 'none';
    editingId = null;
    addModal.show();
  });

  /* ── Add / Edit ── */
  let editingId = null;

  document.getElementById('pForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('pTitle').value.trim();
    const desc  = document.getElementById('pDesc').value.trim();
    const cat   = document.getElementById('pCat').value;
    const tech  = document.getElementById('pTech').value.trim().split(',').map(s => s.trim()).filter(Boolean);
    const urlVal = document.getElementById('pImgUrl').value.trim();
    const file   = document.getElementById('pImgFile').files[0];

    if (!title || !desc || !cat) { alert('Please fill in Title, Description, and Category.'); return; }

    const proceed = (imgSrc) => {
      if (editingId) {
        const idx = projects.findIndex(p => p.id === editingId);
        if (idx > -1) {
          projects[idx] = { ...projects[idx], title, desc, category: cat, tech,
            img: imgSrc || projects[idx].img };
        }
      } else {
        projects.push({ id: Date.now(), title, desc, category: cat, tech,
          img: imgSrc || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80' });
      }
      saveProjects(projects);
      const activeFilter = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
      render(activeFilter);
      addModal.hide();
      editingId = null;
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = e => proceed(e.target.result);
      reader.readAsDataURL(file);
    } else { proceed(urlVal || null); }
  });

  // Image preview
  document.getElementById('pImgFile').addEventListener('change', function() {
    if (!this.files[0]) return;
    const wrap = document.getElementById('imgPreviewWrap');
    const img  = document.getElementById('imgPreviewEl');
    const r = new FileReader();
    r.onload = e => { img.src = e.target.result; wrap.style.display = 'block'; };
    r.readAsDataURL(this.files[0]);
  });

  /* ── Edit ── */
  window.openEdit = (id) => {
    const p = projects.find(p => p.id === id);
    if (!p) return;
    editingId = id;
    document.getElementById('modalHeading').textContent = 'Edit Project';
    document.getElementById('pTitle').value = p.title;
    document.getElementById('pDesc').value  = p.desc;
    document.getElementById('pCat').value   = p.category;
    document.getElementById('pTech').value  = p.tech.join(', ');
    document.getElementById('pImgUrl').value = p.img.startsWith('data:') ? '' : p.img;
    const wrap = document.getElementById('imgPreviewWrap');
    const el   = document.getElementById('imgPreviewEl');
    el.src = p.img; wrap.style.display = 'block';
    addModal.show();
  };

  /* ── Delete + Undo ── */
  window.deleteProject = (id) => {
    const idx = projects.findIndex(p => p.id === id);
    if (idx === -1) return;
    lastDeleted = { data: { ...projects[idx] }, idx };
    projects.splice(idx, 1);
    saveProjects(projects);
    const activeFilter = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
    render(activeFilter);
    showUndo();
  };

  function showUndo() {
    const toast = document.getElementById('undoToast');
    toast.classList.add('show');
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => { toast.classList.remove('show'); lastDeleted = null; }, 5500);
  }

  document.getElementById('undoBtn')?.addEventListener('click', () => {
    if (!lastDeleted) return;
    projects.splice(lastDeleted.idx, 0, lastDeleted.data);
    saveProjects(projects);
    lastDeleted = null;
    clearTimeout(undoTimer);
    document.getElementById('undoToast').classList.remove('show');
    const activeFilter = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
    render(activeFilter);
  });

  /* ── Preview ── */
  window.openPreview = (id) => {
    const p = projects.find(p => p.id === id);
    if (!p) return;
    document.getElementById('pvTitle').textContent  = p.title;
    document.getElementById('pvImg').src            = p.img;
    document.getElementById('pvCat').textContent    = p.category;
    document.getElementById('pvDesc').textContent   = p.desc;
    document.getElementById('pvTech').innerHTML     = p.tech.map(t => `<span class="tag">${t}</span>`).join('');
    previewModal.show();
  };

  // Initial render
  render();
}

/* ──────────────────────────────────────────────────────────────
   MISC — Navbar hamburger animate
   ────────────────────────────────────────────────────────────── */
document.querySelectorAll('.navbar-toggler').forEach(tog => {
  tog.addEventListener('click', function() {
    this.classList.toggle('is-active');
  });
});
