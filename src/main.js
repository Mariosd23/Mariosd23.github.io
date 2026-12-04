const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const menuBackdrop = document.getElementById('mobile-menu-backdrop');
let lastFocusedElement = null;

function setHeaderState() {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
}

function openMenu() {
  lastFocusedElement = document.activeElement;
  mobileMenu.hidden = false;
  menuBackdrop.hidden = false;
  document.body.classList.add('nav-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuClose.focus();
}

function closeMenu({ restoreFocus = true } = {}) {
  mobileMenu.hidden = true;
  menuBackdrop.hidden = true;
  document.body.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  if (restoreFocus && lastFocusedElement) lastFocusedElement.focus();
}

menuToggle.addEventListener('click', openMenu);
menuClose.addEventListener('click', () => closeMenu());
menuBackdrop.addEventListener('click', () => closeMenu());
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => closeMenu({ restoreFocus: false }));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu();
  if (event.key === 'Tab' && !mobileMenu.hidden) {
    const focusable = [...mobileMenu.querySelectorAll('a, button')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 800 && !mobileMenu.hidden) closeMenu({ restoreFocus: false });
});
window.addEventListener('scroll', setHeaderState, { passive: true });
setHeaderState();

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('.project[data-category]')];
const filterStatus = document.getElementById('filter-status');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    let visibleCount = 0;
    projects.forEach((project) => {
      const visible = selected === 'all' || project.dataset.category === selected;
      project.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}`;
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

document.getElementById('current-year').textContent = new Date().getFullYear();
