const body = document.body;
const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const toggleButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');

requestAnimationFrame(() => {
  body.classList.add('page-ready');
});

if (toggleButton && nav) {
  toggleButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggleButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const sections = Array.from(document.querySelectorAll('main section[id]'));
const linkMap = new Map(Array.from(navLinks).map((link) => [link.getAttribute('href').slice(1), link]));

if ('IntersectionObserver' in window && sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const link = linkMap.get(id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((navLink) => navLink.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0.01,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;

const updateScrollState = () => {
  const offset = window.scrollY;

  if (header) {
    header.classList.toggle('is-scrolled', offset > 16);
  }

  if (hero && !reducedMotion.matches) {
    const shift = Math.min(offset * 0.12, 36);
    hero.style.setProperty('--hero-shift', `${shift}px`);
  }

  ticking = false;
};

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  },
  { passive: true }
);

updateScrollState();
