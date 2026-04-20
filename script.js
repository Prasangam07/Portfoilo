/* =========================================
   NAVBAR — scroll shrink & active link
   ========================================= */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

/* =========================================
   HAMBURGER MENU
   ========================================= */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
navLinks.forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));

/* =========================================
   TYPED TEXT EFFECT
   ========================================= */
const phrases = [
  'Cyber Security Analyst',
  'Penetration Tester',
  'Cyber Threat Investigator',
  'Network Engineer',
  'Bug Bounty Hunter',
  'SOC Analyst',
];

let phraseIndex = 0;
let charIndex   = 0;
let deleting    = false;
const typedEl   = document.getElementById('typed-text');

function type() {
  const current = phrases[phraseIndex];

  if (!deleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 55 : 95);
}

type();

/* =========================================
   INTERSECTION OBSERVER — fade-in & skill bars
   ========================================= */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });

      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Also observe containers that hold fade-in children but are not themselves fade-in
document.querySelectorAll(
  '.about-grid, .contact-wrap'
).forEach(el => {
  if (!el.classList.contains('fade-in')) {
    el.classList.add('fade-in');
    observer.observe(el);
  }
});

/* =========================================
   ANIMATED COUNTERS (About stats)
   ========================================= */
const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-num').forEach(counter => {
        const target = +counter.dataset.target;
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const tick = setInterval(() => {
          count = Math.min(count + step, target);
          counter.textContent = count;
          if (count >= target) clearInterval(tick);
        }, 40);
      });
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.3 }
);

const aboutGrid = document.querySelector('.about-grid');
if (aboutGrid) counterObserver.observe(aboutGrid);

/* =========================================
   CONTACT FORM
   ========================================= */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = 'var(--green)';
    btn.style.borderColor = 'var(--green)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

/* =========================================
   SMOOTH SCROLL
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
