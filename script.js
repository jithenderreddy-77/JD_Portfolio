/* ────────────────────────────────────────────────────────
   Portfolio JS – 3D Interactive Portfolio
──────────────────────────────────────────────────────── */

// ── DEVICE DETECTION ──────────────────────────────────
const isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
const isMobile = isTouchDevice || window.innerWidth <= 768;

// ── PARTICLE CANVAS ────────────────────────────────────
(function initParticles(){
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];
  const PARTICLE_COUNT = isMobile ? 25 : 60;
  const CONNECT_DIST = isMobile ? 0 : 120; // skip lines on mobile
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  for(let i = 0; i < PARTICLE_COUNT; i++){
    particles.push({
      x: Math.random()*2000, y: Math.random()*2000,
      r: Math.random()*2+1, vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3,
      a: Math.random()*0.5+0.1
    });
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(108,99,255,${p.a})`;
      ctx.fill();
    });
    if(CONNECT_DIST > 0){
      for(let i=0;i<particles.length;i++){
        for(let j=i+1;j<particles.length;j++){
          const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
          const dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<CONNECT_DIST){
            ctx.beginPath();
            ctx.moveTo(particles[i].x,particles[i].y);
            ctx.lineTo(particles[j].x,particles[j].y);
            ctx.strokeStyle=`rgba(108,99,255,${0.06*(1-dist/CONNECT_DIST)})`;
            ctx.lineWidth=1;
            ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── NAVBAR SCROLL ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  // active link
  const sections = document.querySelectorAll('section[id]');
  let cur = '';
  sections.forEach(s => { if(window.scrollY >= s.offsetTop - 100) cur = s.id; });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#'+cur);
  });
});

// hamburger
const ham   = document.getElementById('hamburger');
const links = document.getElementById('nav-links');
ham.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => links.classList.remove('open')));

// ── TYPEWRITER ────────────────────────────────────────
(function typewriter(){
  const el    = document.getElementById('typewriter');
  const words = ['Software Engineer','Aspiring Developer','Problem Solver','Quick Learner','Tech Enthusiast'];
  let wi=0, ci=0, deleting=false;
  function tick(){
    const word = words[wi];
    el.textContent = deleting ? word.slice(0,ci--) : word.slice(0,ci++);
    let speed = deleting ? 60 : 110;
    if(!deleting && ci>word.length){ speed=1800; deleting=true; }
    if(deleting && ci<0){ deleting=false; ci=0; wi=(wi+1)%words.length; speed=400; }
    setTimeout(tick, speed);
  }
  tick();
})();

// ── COUNTER ANIMATION ─────────────────────────────────
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = +el.dataset.target;
    let cur = 0;
    const step = () => {
      cur = Math.min(cur + Math.ceil(target/30), target);
      el.textContent = cur;
      if(cur < target) requestAnimationFrame(step);
    };
    step();
  });
}
const heroObs = new IntersectionObserver(entries => {
  if(entries[0].isIntersecting){ animateCounters(); heroObs.disconnect(); }
},{threshold:0.4});
heroObs.observe(document.querySelector('.hero-stats'));

// Cards use pure CSS :hover for accent strip — no JS needed

// ── SKILLS ────────────────────────────────────────────
const skillsData = {
  frontend:[
    {name:'HTML5',     emoji:'🌐', pct:92},
    {name:'CSS3',      emoji:'🎨', pct:93},
    {name:'JavaScript',emoji:'🟨', pct:85},
    {name:'Responsive',emoji:'📱', pct:85},
  ],
  backend:[
    {name:'C',         emoji:'⚙️', pct:80},
    {name:'Java',      emoji:'☕', pct:85},
    {name:'Python',    emoji:'🐍', pct:92},
    {name:'DSA',       emoji:'🧠', pct:85},
  ],
  tools:[
    {name:'GitHub',     emoji:'🔀', pct:88},
    {name:'Canva',      emoji:'🎯', pct:92},
    {name:'MS Office',  emoji:'📊', pct:85},
    {name:'Google Sheets',emoji:'📋', pct:80},
    {name:'Data Viz',   emoji:'📈', pct:75},
  ]
};
const grid = document.getElementById('skills-grid');
function renderSkills(tab){
  grid.innerHTML = '';
  skillsData[tab].forEach((s,i) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.style.animationDelay = i*0.07+'s';
    card.innerHTML = `<div class="skill-emoji">${s.emoji}</div><div class="skill-name">${s.name}</div><div class="skill-level"><div class="skill-fill" data-pct="${s.pct}"></div></div>`;
    grid.appendChild(card);

    setTimeout(() => { card.querySelector('.skill-fill').style.width = s.pct+'%'; }, 50 + i*70);
  });
}
renderSkills('frontend');
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.tab);
  });
});

// ── SCROLL REVEAL ─────────────────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.12});
document.querySelectorAll('.timeline-item,.project-card,.reveal').forEach(el => revealObs.observe(el));

// Stagger project cards
document.querySelectorAll('.project-card').forEach((c,i) => {
  c.style.transitionDelay = i*0.15+'s';
});

// ── CONTACT FORM WITH VALIDATION ──────────────────────
const contactForm = document.getElementById('contact-form');
const formName    = document.getElementById('form-name');
const formEmail   = document.getElementById('form-email');
const formMessage = document.getElementById('form-message');
const formError   = document.getElementById('form-error');
const formSuccess = document.getElementById('form-success');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateField(field, condition) {
  field.classList.remove('valid', 'invalid');
  if (!condition) {
    field.classList.add('invalid');
    return false;
  }
  field.classList.add('valid');
  return true;
}

// Real-time validation on blur
[formName, formEmail, formMessage].forEach(f => {
  f.addEventListener('blur', () => {
    if (f === formEmail) validateField(f, isValidEmail(f.value));
    else validateField(f, f.value.trim().length > 0);
  });
  f.addEventListener('input', () => {
    f.classList.remove('invalid');
    formError.classList.remove('show');
  });
});

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  formError.classList.remove('show');
  formSuccess.classList.remove('show');

  const nameOk    = validateField(formName, formName.value.trim().length >= 2);
  const emailOk   = validateField(formEmail, isValidEmail(formEmail.value));
  const messageOk = validateField(formMessage, formMessage.value.trim().length >= 10);

  if (!nameOk || !emailOk || !messageOk) {
    let msg = '⚠️ ';
    if (!nameOk) msg += 'Enter your name. ';
    if (!emailOk) msg += 'Enter a valid email. ';
    if (!messageOk) msg += 'Message must be at least 10 characters.';
    formError.textContent = msg;
    formError.classList.add('show');
    return;
  }

  const btn = document.getElementById('btn-send-text');
  btn.textContent = 'Sending…';
  setTimeout(() => {
    btn.textContent = 'Send Message 🚀';
    [formName, formEmail, formMessage, document.getElementById('form-subject')].forEach(f => {
      f.classList.remove('valid', 'invalid');
    });
    this.reset();
    showThankYouOverlay();
  }, 1200);
});

// ── THANK YOU OVERLAY & CONFETTI ──────────────────────
const tyOverlay = document.getElementById('ty-overlay');
const tyCloseBtn = document.getElementById('ty-close-btn');
const tyCanvas = document.getElementById('ty-confetti');
const tyCtx = tyCanvas.getContext('2d');
let confettiParticles = [];
let confettiAnimId = null;
let sparkleIntervalId = null;

function showThankYouOverlay() {
  // Size canvas
  tyCanvas.width = window.innerWidth;
  tyCanvas.height = window.innerHeight;
  // Launch confetti
  confettiParticles = [];
  for (let i = 0; i < 160; i++) {
    confettiParticles.push(createConfetti());
  }
  // Add floating sparkles to DOM
  spawnSparkles();
  // Show overlay
  tyOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  animateConfetti();
}

function hideThankYouOverlay() {
  tyOverlay.classList.remove('active');
  document.body.style.overflow = '';
  cancelAnimationFrame(confettiAnimId);
  confettiParticles = [];
  tyCtx.clearRect(0, 0, tyCanvas.width, tyCanvas.height);
  if (sparkleIntervalId) clearInterval(sparkleIntervalId);
  // Remove sparkles
  document.querySelectorAll('.ty-sparkle').forEach(s => s.remove());
}

tyCloseBtn.addEventListener('click', hideThankYouOverlay);
tyOverlay.addEventListener('click', (e) => {
  if (e.target === tyOverlay) hideThankYouOverlay();
});

function createConfetti() {
  const colors = [
    '#6c63ff', '#00c6ff', '#7c3aed', '#f59e0b', '#10b981',
    '#ef4444', '#ec4899', '#8b5cf6', '#06b6d4', '#f97316',
    '#22d3ee', '#a78bfa', '#34d399', '#fbbf24', '#fb923c'
  ];
  return {
    x: Math.random() * tyCanvas.width,
    y: tyCanvas.height + Math.random() * 100,
    w: Math.random() * 10 + 5,
    h: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 8,
    vy: -(Math.random() * 14 + 8),
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 12,
    gravity: 0.12 + Math.random() * 0.08,
    opacity: 1,
    decay: 0.003 + Math.random() * 0.003,
    shape: Math.random() > 0.5 ? 'rect' : 'circle'
  };
}

function animateConfetti() {
  tyCtx.clearRect(0, 0, tyCanvas.width, tyCanvas.height);
  let active = false;
  confettiParticles.forEach(p => {
    if (p.opacity <= 0) return;
    active = true;
    p.x += p.vx;
    p.vy += p.gravity;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.opacity -= p.decay;
    p.vx *= 0.99;

    tyCtx.save();
    tyCtx.translate(p.x, p.y);
    tyCtx.rotate((p.rotation * Math.PI) / 180);
    tyCtx.globalAlpha = Math.max(0, p.opacity);
    tyCtx.fillStyle = p.color;

    if (p.shape === 'rect') {
      tyCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    } else {
      tyCtx.beginPath();
      tyCtx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
      tyCtx.fill();
    }
    tyCtx.restore();
  });

  // Spawn new bursts periodically for 4 seconds
  if (confettiParticles.length > 0 && confettiParticles[0]._startTime === undefined) {
    confettiParticles[0]._startTime = Date.now();
  }
  const elapsed = Date.now() - (confettiParticles[0]?._startTime || Date.now());
  if (elapsed < 4000 && Math.random() < 0.08) {
    for (let i = 0; i < 8; i++) confettiParticles.push(createConfetti());
  }

  if (active) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  }
}

function spawnSparkles() {
  const overlay = tyOverlay;
  const colors = ['#6c63ff', '#00c6ff', '#7c3aed', '#f59e0b', '#10b981', '#ec4899'];
  let count = 0;
  sparkleIntervalId = setInterval(() => {
    if (count > 30 || !tyOverlay.classList.contains('active')) {
      clearInterval(sparkleIntervalId);
      return;
    }
    const sparkle = document.createElement('div');
    sparkle.className = 'ty-sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.bottom = '-10px';
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.width = (Math.random() * 8 + 4) + 'px';
    sparkle.style.height = sparkle.style.width;
    sparkle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${sparkle.style.background}`;
    sparkle.style.animation = `ty-float ${3 + Math.random() * 4}s ease-out forwards`;
    overlay.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 7000);
    count++;
  }, 200);
}

// ── SMOOTH SCROLL for anchor links ───────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
  });
});

// ── ADD reveal class to section headers ───────────────
document.querySelectorAll('.section-tag,.section-title,.section-sub,.about-text-content,.contact-info,.experience-fresher').forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});

// ── CONTACT TAGLINE PARTICLES ─────────────────────────
(function initTaglineParticles(){
  const container = document.getElementById('tagline-particles');
  if(!container) return;
  const colors = ['#6c63ff','#00c6ff','#7c3aed','#4f46e5'];
  for(let i = 0; i < 12; i++){
    const p = document.createElement('div');
    p.className = 'tagline-particle';
    p.style.left = Math.random()*100 + '%';
    p.style.bottom = Math.random()*30 + '%';
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.animationDelay = (Math.random()*4).toFixed(1) + 's';
    p.style.animationDuration = (3 + Math.random()*3).toFixed(1) + 's';
    p.style.width = (2 + Math.random()*3) + 'px';
    p.style.height = p.style.width;
    container.appendChild(p);
  }
})();

// ── TAGLINE SCROLL REVEAL (re-trigger word animations) ─
const taglineEl = document.getElementById('contact-tagline');
if(taglineEl){
  taglineEl.classList.add('reveal');
  revealObs.observe(taglineEl);
}

// Add tilt to fresher card
const fresherCard = document.getElementById('exp-fresher');


// ── RIPPLE EFFECT ON BUTTONS ──────────────────────────
document.querySelectorAll('.btn-primary,.btn-outline,.btn-hire,.cs-link,.proj-link').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
    this.style.setProperty('--ripple-x', x + '%');
    this.style.setProperty('--ripple-y', y + '%');
    this.classList.remove('ripple');
    void this.offsetWidth; // force reflow
    this.classList.add('ripple');
    setTimeout(() => this.classList.remove('ripple'), 600);
  });
});

// ── MAGNETIC HOVER for CTA buttons ────────────────────
document.querySelectorAll('.btn-primary,.btn-outline,.btn-hire,.ty-close-btn').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.2;
    const dy = (e.clientY - cy) * 0.2;
    const baseTransform = window.getComputedStyle(this).transform;
    this.style.translate = `${dx}px ${dy}px`;
  });
  btn.addEventListener('mouseleave', function() {
    this.style.translate = '';
  });
});

// ── PROTECTED DOCUMENT VIEWER ─────────────────────────
const docOverlay = document.getElementById('doc-viewer-overlay');
const docContent = document.getElementById('doc-content');
let currentDoc = 'resume';
let resumeHTML = '';
let cvHTML = '';

// Preload both documents
fetch('resume_content.html')
  .then(r => r.text())
  .then(html => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    resumeHTML = doc.body.innerHTML;
  })
  .catch(() => { resumeHTML = '<p>Resume could not be loaded.</p>'; });

fetch('cv_content.html')
  .then(r => r.text())
  .then(html => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    cvHTML = doc.body.innerHTML;
  })
  .catch(() => { cvHTML = '<p>CV could not be loaded.</p>'; });

function openDocViewer(type) {
  currentDoc = type;
  docContent.innerHTML = type === 'resume' ? resumeHTML : cvHTML;
  document.getElementById('doc-tab-resume').classList.toggle('active', type === 'resume');
  document.getElementById('doc-tab-cv').classList.toggle('active', type === 'cv');
  docOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function switchDoc(type) {
  if (type === currentDoc) return;
  currentDoc = type;
  docContent.style.opacity = '0';
  docContent.style.transform = 'translateY(10px)';
  setTimeout(() => {
    docContent.innerHTML = type === 'resume' ? resumeHTML : cvHTML;
    docContent.style.opacity = '1';
    docContent.style.transform = 'translateY(0)';
  }, 200);
  document.getElementById('doc-tab-resume').classList.toggle('active', type === 'resume');
  document.getElementById('doc-tab-cv').classList.toggle('active', type === 'cv');
}

function closeDocViewer() {
  docOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on backdrop click
docOverlay.addEventListener('click', (e) => {
  if (e.target === docOverlay || e.target.classList.contains('doc-viewer-shield')) {
    closeDocViewer();
  }
});

// ── ANTI-SCREENSHOT & PROTECTION MEASURES ─────────────

// 1. Disable right-click everywhere on document viewer
docOverlay.addEventListener('contextmenu', (e) => e.preventDefault());

// 2. Block ALL dangerous keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (!docOverlay.classList.contains('active')) return;

  // PrintScreen — close viewer immediately & clear clipboard
  if (e.key === 'PrintScreen' || e.key === 'Snapshot') {
    e.preventDefault();
    closeDocViewer();
    navigator.clipboard.writeText('Screenshot blocked').catch(() => {});
    return;
  }
  // Ctrl/Cmd + S, P, C, U, A (save, print, copy, source, select-all)
  if ((e.ctrlKey || e.metaKey) && ['s','p','c','u','a'].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
  // Ctrl/Cmd + Shift + I/J/C (DevTools variants)
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i','j','c','s'].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
  // macOS Cmd+Shift+3/4/5 (screenshot shortcuts) — can't fully block but close viewer
  if (e.metaKey && e.shiftKey && ['3','4','5'].includes(e.key)) {
    closeDocViewer();
  }
  // F12, F5
  if (e.key === 'F12' || e.key === 'F5') e.preventDefault();
  // Escape to close
  if (e.key === 'Escape') closeDocViewer();
});

// 3. Blur content INSTANTLY when tab loses focus
document.addEventListener('visibilitychange', () => {
  if (docOverlay.classList.contains('active')) {
    if (document.hidden) {
      docOverlay.classList.add('blurred');
    } else {
      setTimeout(() => docOverlay.classList.remove('blurred'), 500);
    }
  }
});

// 4. Blur on window blur (alt-tab, screen recording tools, notification center)
window.addEventListener('blur', () => {
  if (docOverlay.classList.contains('active')) {
    docOverlay.classList.add('blurred');
  }
});
window.addEventListener('focus', () => {
  if (docOverlay.classList.contains('active')) {
    setTimeout(() => docOverlay.classList.remove('blurred'), 500);
  }
});

// 5. Prevent drag (stops drag-to-desktop saving)
docOverlay.addEventListener('dragstart', (e) => e.preventDefault());

// 6. Smooth tab switching transition
docContent.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

// 7. Detect Screen Capture API usage (screen recording detection)
if (navigator.mediaDevices) {
  const origGetDisplayMedia = navigator.mediaDevices.getDisplayMedia;
  if (origGetDisplayMedia) {
    navigator.mediaDevices.getDisplayMedia = function() {
      if (docOverlay.classList.contains('active')) {
        closeDocViewer();
      }
      return origGetDisplayMedia.apply(this, arguments);
    };
  }
}

// 8. Mobile: prevent long-press context menu & multi-touch screenshot
// Only block multi-touch (3-finger screenshot gesture etc)
docOverlay.addEventListener('touchstart', (e) => {
  if (e.touches.length > 1) e.preventDefault();
}, { passive: false });

// Do NOT block touchend on the overlay — it prevents close button & tab taps
// Instead, use touchmove passive for scroll and let taps pass through normally

// Allow scroll inside doc-viewer-body
const docBody = document.getElementById('doc-viewer-body');
docBody.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
docBody.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
docBody.addEventListener('touchend', (e) => e.stopPropagation(), { passive: true });

// 9. Prevent copy event
docOverlay.addEventListener('copy', (e) => {
  e.preventDefault();
  e.clipboardData.setData('text/plain', 'Copying is disabled.');
});

// 10. Mobile-friendly close button — ensure it works on touch devices
const docCloseBtn = document.getElementById('doc-close-btn');
// Use both click and touchend for maximum compatibility
docCloseBtn.addEventListener('touchend', (e) => {
  e.preventDefault();
  e.stopPropagation();
  closeDocViewer();
}, { passive: false });

// Mobile-friendly doc tab switching
document.querySelectorAll('.doc-tab').forEach(tab => {
  tab.addEventListener('touchend', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const type = tab.id === 'doc-tab-resume' ? 'resume' : 'cv';
    switchDoc(type);
  }, { passive: false });
});

// Close doc viewer when tapping the backdrop (not the container) on mobile
docOverlay.addEventListener('touchend', (e) => {
  if (e.target === docOverlay || e.target.classList.contains('doc-viewer-shield')) {
    e.preventDefault();
    closeDocViewer();
  }
}, { passive: false });
