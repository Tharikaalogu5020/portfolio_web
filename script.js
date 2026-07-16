/* ============================================
   PORTFOLIO JAVASCRIPT — Tharikaa Loganathan
   Interactions, Animations, Particle Canvas
   ============================================ */

'use strict';

/* ===========================
   1. LOADER
   =========================== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflowY = 'auto';
  }, 2200);
});
document.body.style.overflowY = 'hidden';

/* ===========================
   GLOBAL BACKGROUND CANVAS
   Full-page animated node network
   =========================== */
(function initBgCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const NODE_COUNT = 55;
  const CONNECT_DIST = 180;
  const PALETTE = [
    [79,  142, 247],   // blue
    [168,  85, 247],   // purple
    [34,  211, 238],   // cyan
    [236,  72, 153],   // pink
  ];

  class BgNode {
    constructor() { this.init(); }
    init() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.vx   = (Math.random() - 0.5) * 0.4;
      this.vy   = (Math.random() - 0.5) * 0.4;
      this.r    = Math.random() * 2.2 + 0.8;
      this.ci   = Math.floor(Math.random() * PALETTE.length);
      this.phase = Math.random() * Math.PI * 2;
      this.speed = 0.008 + Math.random() * 0.006;
    }
    update(t) {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < -20)  this.x = W + 20;
      if (this.x > W+20) this.x = -20;
      if (this.y < -20)  this.y = H + 20;
      if (this.y > H+20) this.y = -20;
      this.phase += this.speed;
    }
    draw(t) {
      const pulse = 0.35 + 0.25 * Math.sin(this.phase);
      const [r,g,b] = PALETTE[this.ci];
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${pulse})`;
      ctx.fill();

      // Soft glow around node
      const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 6);
      grd.addColorStop(0, `rgba(${r},${g},${b},${pulse * 0.18})`);
      grd.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * 6, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    }
  }

  const nodes = Array.from({ length: NODE_COUNT }, () => new BgNode());

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.012;

    // Draw connections between nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx   = nodes[i].x - nodes[j].x;
        const dy   = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist / CONNECT_DIST) * 0.18;
          const [r,g,b] = PALETTE[nodes[i].ci];
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.lineWidth   = 0.8;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw and update nodes
    nodes.forEach(n => { n.update(t); n.draw(t); });
    requestAnimationFrame(draw);
  }
  draw();
})();



/* ===========================
   2. PARTICLE CANVAS
   =========================== */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: null, y: null, radius: 120 };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const COLORS = ['rgba(79,142,247,', 'rgba(168,85,247,', 'rgba(34,211,238,'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 2.5 + 0.5;
      this.baseX = this.x;
      this.baseY = this.y;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.15;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = W;
      if (this.x > W) this.x = 0;
      if (this.y < 0) this.y = H;
      if (this.y > H) this.y = 0;
      if (mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += dx * force * 0.04;
          this.y += dy * force * 0.04;
        }
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(79,142,247,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();

  document.getElementById('hero').addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  document.getElementById('hero').addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
})();

/* ===========================
   3. TYPED TEXT ANIMATION
   =========================== */
(function initTyped() {
  const el = document.getElementById('typedText');
  const roles = [
    'AI & Data Science Undergraduate',
    'Backend Developer',
    'UI/UX Designer',
    'React Developer'
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 45);
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
      setTimeout(type, 80);
    }
  }
  setTimeout(type, 1200);
})();

/* ===========================
   4. NAVBAR SCROLL BEHAVIOR
   =========================== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 30);
    backToTop.classList.toggle('visible', scrollY > 500);

    let current = '';
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ===========================
   5. HAMBURGER MENU
   =========================== */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
})();

/* ===========================
   6. DARK / LIGHT MODE TOGGLE
   =========================== */
(function initTheme() {
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const html = document.documentElement;
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  icon.textContent = saved === 'dark' ? '🌙' : '☀️';

  btn.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    icon.textContent = next === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('portfolio-theme', next);
  });
})();

/* ===========================
   7. SCROLL REVEAL ANIMATIONS
   =========================== */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          const w = bar.getAttribute('data-width');
          if (w) bar.style.width = w + '%';
        });
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  setTimeout(() => {
    document.querySelectorAll('.skill-fill').forEach(bar => {
      const parent = bar.closest('.reveal');
      if (parent && parent.classList.contains('visible')) {
        bar.style.width = bar.getAttribute('data-width') + '%';
      }
    });
  }, 2400);
})();

/* ===========================
   8. CONTACT FORM VALIDATION
   =========================== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name:    { el: document.getElementById('formName'),    err: document.getElementById('nameError'),    validate: v => v.trim().length >= 2 },
    email:   { el: document.getElementById('formEmail'),   err: document.getElementById('emailError'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    subject: { el: document.getElementById('formSubject'), err: document.getElementById('subjectError'), validate: v => v.trim().length >= 3 },
    message: { el: document.getElementById('formMessage'), err: document.getElementById('messageError'), validate: v => v.trim().length >= 10 },
  };

  function validateField(key) {
    const { el, err, validate } = fields[key];
    const valid = validate(el.value);
    el.classList.toggle('error', !valid);
    err.classList.toggle('visible', !valid);
    return valid;
  }

  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('blur', () => validateField(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.classList.contains('error')) validateField(key);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const allValid = Object.keys(fields).map(k => validateField(k)).every(Boolean);
    if (!allValid) return;

    const btn  = document.getElementById('submitBtn');
    const text = document.getElementById('submitText');
    btn.disabled = true;
    text.textContent = '⏳ Sending...';

    setTimeout(() => {
      btn.disabled = false;
      text.textContent = 'Send Message 🚀';
      form.reset();
      document.getElementById('formSuccess').classList.add('visible');
      setTimeout(() => document.getElementById('formSuccess').classList.remove('visible'), 4000);
    }, 1800);
  });
})();

/* ===========================
   9. SMOOTH ANCHOR SCROLL
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = document.getElementById('navbar').offsetHeight;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ===========================
   10. CARD TILT EFFECT (desktop only)
   =========================== */
(function initTilt() {
  if (window.innerWidth < 768) return;
  document.querySelectorAll('.project-card, .achievement-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
      card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ===========================
   11. COUNTER ANIMATION
   =========================== */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target    = parseFloat(el.textContent);
        const isDecimal = el.textContent.includes('.');
        const suffix    = el.textContent.replace(/[0-9.]/g, '');
        let start = 0;
        const duration  = 1500;
        const step      = 16;
        const increment = target / (duration / step);
        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            el.textContent = (isDecimal ? target.toFixed(1) : Math.floor(target)) + suffix;
            clearInterval(timer);
          } else {
            el.textContent = (isDecimal ? start.toFixed(1) : Math.floor(start)) + suffix;
          }
        }, step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => observer.observe(el));
})();

/* ===========================
   12. CUSTOM MAGNETIC CURSOR
   =========================== */
(function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let ringX  = mouseX, ringY = mouseY;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  const interactives = 'a, button, .project-card, .cert-card, .achievement-card, .skill-chip, .nav-link, .social-link, .contact-detail-item, .tag';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicking'));

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();



/* ===========================
   14. BUTTON RIPPLE EFFECT
   =========================== */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', e => {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className    = 'ripple-effect';
      ripple.style.width  = ripple.style.height = size + 'px';
      ripple.style.left   = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top    = (e.clientY - rect.top  - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
})();

/* ===========================
   15. SKILL CATEGORY SPOTLIGHT
   =========================== */
(function initSkillSpotlight() {
  document.querySelectorAll('.skill-category').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%';
      const my = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
      card.style.setProperty('--mx', mx);
      card.style.setProperty('--my', my);
    });
  });
})();



/* ===========================
   17. STAGGERED CERT CARD ENTRANCE
   =========================== */
(function initStagger() {
  const certCards = document.querySelectorAll('.cert-card');
  const certObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0) rotateX(0deg)';
        }, i * 80);
        certObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  certCards.forEach(card => {
    card.style.opacity    = '0';
    card.style.transform  = 'translateY(30px) rotateX(8deg)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    certObserver.observe(card);
  });
})();

/* ===========================
   18. PARALLAX HERO
   =========================== */
(function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero || window.innerWidth < 768) return;
  const content = hero.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight && content) {
      content.style.transform = `translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });
})();

/* ===========================
   19. MAGNETIC BUTTONS
   =========================== */
(function initMagneticButtons() {
  if (window.innerWidth < 768) return;
  document.querySelectorAll('.btn-primary, .btn-secondary, .social-link').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect    = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const diffX   = (e.clientX - centerX) * 0.25;
      const diffY   = (e.clientY - centerY) * 0.25;
      btn.style.transform = `translate(${diffX}px, ${diffY}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ===========================
   20. LOADER TEXT CYCLE
   =========================== */
(function initLoaderText() {
  const loaderText = document.querySelector('.loader-text');
  if (!loaderText) return;
  const msgs = ['Initializing...', 'Loading portfolio...', 'Almost ready ✨', 'Welcome!'];
  let i = 0;
  const iv = setInterval(() => {
    i++;
    if (i >= msgs.length) { clearInterval(iv); return; }
    loaderText.style.opacity = '0';
    setTimeout(() => {
      loaderText.textContent    = msgs[i];
      loaderText.style.opacity  = '1';
    }, 300);
  }, 550);
  loaderText.style.transition = 'opacity 0.3s ease';
})();
