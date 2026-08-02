/* ==========================================================================
   YABETS.DEV — PREMIUM PORTFOLIO SCRIPT
   1. Content data (skills, services, projects, timeline, testimonials)
   2. Render functions
   3. Navbar (scroll state, hide/show, mobile toggle, active link)
   4. Scroll progress bar
   5. Cursor glow + magnetic buttons
   6. Particle background (canvas)
   7. Scroll reveal (IntersectionObserver)
   8. Typing animation
   9. Number counters
   10. Skill bar animation
   11. Contact form (client-side only)
   12. Misc (year, back-to-top)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderServices();
  renderProjects();
  renderTimeline();
  renderTestimonials();

  initNavbar();
  initScrollProgress();
  initCursorGlow();
  initMagneticButtons();
  initParticles();
  initScrollReveal();
  initTypingAnimation();
  initCounters();
  initSkillBars();
  initContactForm();
  initBackToTop();
  initServiceTilt();

  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ---------- 1. Content data ---------- */
const SKILLS = [
  { name: 'HTML5', pct: 95, icon: 'H5' },
  { name: 'CSS3', pct: 92, icon: 'C3' },
  { name: 'JavaScript', pct: 90, icon: 'JS' },
  { name: 'Responsive Design', pct: 93, icon: 'RD' },
  { name: 'Git', pct: 88, icon: 'GIT' },
  { name: 'GitHub', pct: 88, icon: 'GH' },
  { name: 'Supabase', pct: 82, icon: 'SB' },
  { name: 'REST APIs', pct: 85, icon: 'API' },
  { name: 'Firebase', pct: 80, icon: 'FB' },
  { name: 'Figma', pct: 84, icon: 'FIG' },
  { name: 'UI/UX Design', pct: 87, icon: 'UX' },
  { name: 'Web Performance', pct: 83, icon: 'WP' },
  { name: 'Problem Solving', pct: 90, icon: 'PS' },
  { name: 'Frontend Development', pct: 93, icon: 'FE' },
  { name: 'Backend Integration', pct: 78, icon: 'BE' },
];

const SERVICES = [
  { title: 'Portfolio Websites', desc: 'Personal sites that showcase your work and story with a premium feel.', icon: 'user' },
  { title: 'Business Websites', desc: 'Fast, credible websites that turn visitors into customers.', icon: 'briefcase' },
  { title: 'Hotel Websites', desc: 'Elegant booking-ready sites built for hospitality brands.', icon: 'bed' },
  { title: 'Landing Pages', desc: 'High-converting pages focused on one clear goal.', icon: 'target' },
  { title: 'Dashboard Design', desc: 'Clean, data-dense interfaces that stay easy to read.', icon: 'grid' },
  { title: 'Frontend Development', desc: 'Pixel-accurate, responsive builds from any design file.', icon: 'code' },
  { title: 'Website Redesign', desc: 'Modernizing outdated sites without losing what works.', icon: 'refresh' },
  { title: 'Website Maintenance', desc: 'Ongoing updates, fixes, and performance tuning.', icon: 'tool' },
];

const ICONS = {
  user: '<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" stroke-width="1.7"/>',
  bed: '<path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 18v2M21 18v2M3 13h18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="10" r="1.4" stroke="currentColor" stroke-width="1.4"/>',
  target: '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/>',
  code: '<path d="M8 6L2 12l6 6M16 6l6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  refresh: '<path d="M3 12a9 9 0 0115.4-6.4M21 12a9 9 0 01-15.4 6.4M3 5v5h5M21 19v-5h-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  tool: '<path d="M14.7 6.3a4 4 0 015 5L14 17l-4 1 1-4 5.7-5.7a4 4 0 010 0z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M6 14L4 20l6-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
};

const PROJECTS = [
  { title: 'Luxury Hotel Website', desc: 'A booking-focused hotel site with immersive gallery and room showcase.', tech: ['HTML5', 'CSS3', 'JavaScript'], glyph: '🏨' },
  { title: 'Modern Pharmacy Website', desc: 'Clean, trustworthy e-commerce experience for a pharmacy brand.', tech: ['JavaScript', 'Supabase', 'CSS3'], glyph: '💊' },
  { title: 'Business Landing Page', desc: 'High-converting landing page built for a SaaS product launch.', tech: ['HTML5', 'CSS3', 'JS'], glyph: '📈' },
  { title: 'Restaurant Website', desc: 'Warm, appetite-driven design with an online menu and reservations.', tech: ['HTML5', 'CSS3', 'JavaScript'], glyph: '🍽️' },
  { title: 'Personal Portfolio', desc: 'An award-worthy portfolio template with premium motion design.', tech: ['CSS3', 'JavaScript'], glyph: '✨' },
  { title: 'Admin Dashboard', desc: 'A data-rich dashboard UI with charts, tables, and live stats.', tech: ['JavaScript', 'Firebase', 'REST'], glyph: '📊' },
];

const TIMELINE = [
  { date: '2023 — Present', title: 'Freelance Web Developer', desc: 'Building modern websites and web applications for businesses and clients — from portfolios to dashboards — focused on premium UI and reliable performance.' },
  { date: '2022 — 2023', title: 'Self-Directed Frontend Study', desc: 'Deepened skills in HTML, CSS, and JavaScript, building progressively more complex projects and learning responsive, accessible design.' },
  { date: '2021 — 2022', title: 'First Steps in Web Development', desc: 'Started learning to code, built first static websites, and discovered a passion for turning ideas into interactive interfaces.' },
];

const TESTIMONIALS = [
  { name: 'Amanuel T.', role: 'Founder, StartUp Hub', quote: 'Yabets delivered a site that looks and feels premium. Communication was clear and the final result exceeded what we asked for.', initials: 'AT' },
  { name: 'Sara M.', role: 'Owner, Boutique Hotel', quote: 'Our booking page finally matches the quality of our hotel. Fast, elegant, and easy for guests to use on mobile.', initials: 'SM' },
  { name: 'Daniel K.', role: 'Product Manager', quote: 'Great attention to detail on animations and responsiveness. Yabets turned our rough brief into a polished dashboard.', initials: 'DK' },
];

/* ---------- 2. Render functions ---------- */
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = SKILLS.map(s => `
    <div class="skill-card">
      <div class="skill-top">
        <div class="skill-name">
          <span class="skill-icon">${s.icon}</span>
          <span>${s.name}</span>
        </div>
        <span class="skill-pct">${s.pct}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-pct="${s.pct}"></div>
      </div>
    </div>
  `).join('');
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map(s => `
    <div class="service-card">
      <div class="service-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none">${ICONS[s.icon]}</svg></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const hues = ['linear-gradient(135deg, rgba(139,92,246,.35), rgba(59,130,246,.15))',
                'linear-gradient(135deg, rgba(59,130,246,.35), rgba(34,211,238,.15))',
                'linear-gradient(135deg, rgba(34,211,238,.3), rgba(139,92,246,.2))'];
  grid.innerHTML = PROJECTS.map((p, i) => `
    <div class="project-card" data-reveal data-reveal-delay="${(i % 3) * 100}">
      <div class="project-thumb" style="background:${hues[i % hues.length]}">
        <span class="thumb-icon" style="font-size:52px;">${p.glyph}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tech-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="#" onclick="return false;">Live Demo</a>
          <a href="#" onclick="return false;">GitHub</a>
        </div>
      </div>
    </div>
  `).join('');
  observeNewReveals();
}

function renderTimeline() {
  const wrap = document.getElementById('timeline');
  wrap.innerHTML = TIMELINE.map((t, i) => `
    <div class="timeline-item" data-reveal data-reveal-delay="${i * 120}">
      <span class="timeline-dot"></span>
      <div class="timeline-card glass">
        <p class="timeline-meta">${t.date}</p>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </div>
    </div>
  `).join('');
  observeNewReveals();
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialGrid');
  grid.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-card glass" data-reveal data-reveal-delay="${i * 100}">
      <div class="testimonial-stars">★★★★★</div>
      <p class="quote">"${t.quote}"</p>
      <div class="testimonial-person">
        <span class="testimonial-avatar">${t.initials}</span>
        <div>
          <strong>${t.name}</strong>
          <span>${t.role}</span>
        </div>
      </div>
    </div>
  `).join('');
  observeNewReveals();
}

/* ---------- 3. Navbar ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const navLinkEls = document.querySelectorAll('[data-nav]');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);

    if (y > lastY && y > 160) navbar.classList.add('hide-nav');
    else navbar.classList.remove('hide-nav');
    lastY = y;
  }, { passive: true });

  toggle.addEventListener('click', () => {
    const expanded = links.classList.toggle('open');
    toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  });

  navLinkEls.forEach(link => link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  // Active link on scroll
  const sections = [...navLinkEls].map(l => document.querySelector(l.getAttribute('href')));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinkEls.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => s && sectionObserver.observe(s));
}

/* ---------- 4. Scroll progress ---------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  }, { passive: true });
}

/* ---------- 5. Cursor glow + magnetic buttons ---------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (window.matchMedia('(hover: none)').matches) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
  });
}

function initServiceTilt() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });
}

/* ---------- 6. Particle background ---------- */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles;
  const COLORS = ['139,92,246', '59,130,246', '34,211,238'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: Math.random() * 0.5 + 0.2,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.fill();
    });

    // connecting lines for nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139,92,246,${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    if (!reduceMotion) requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  tick();
}

/* ---------- 7. Scroll reveal ---------- */
let revealObserver;
function initScrollReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.revealDelay || 0;
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
}
function observeNewReveals() {
  if (!revealObserver) return;
  document.querySelectorAll('[data-reveal]:not(.in-view)').forEach(el => revealObserver.observe(el));
}

/* ---------- 8. Typing animation ---------- */
function initTypingAnimation() {
  const target = document.getElementById('typeTarget');
  const phrases = [
    'Full Stack Web Developer.',
    'Building modern websites.',
    'Crafting web apps & digital experiences.',
  ];
  let phraseIndex = 0, charIndex = 0, deleting = false;

  function step() {
    const current = phrases[phraseIndex];
    if (!deleting) {
      charIndex++;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(step, 1600);
        return;
      }
    } else {
      charIndex--;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(step, deleting ? 35 : 55);
  }
  step();
}

/* ---------- 9. Number counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- 10. Skill bar animation ---------- */
function initSkillBars() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct + '%';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-bar-fill').forEach(bar => obs.observe(bar));
}

/* ---------- 11. Contact form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = 'Thanks! Your message has been prepared — connect a backend (e.g. Supabase) to send it live.';
    form.reset();
  });
}

/* ---------- 12. Misc ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
