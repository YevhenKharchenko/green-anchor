const contextMenu = document.querySelector('.context-menu');
const menuBtn = document.querySelector('.nav-btn');

function setMenuOpen(open) {
  contextMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close mobile menu' : 'Open mobile menu');
}

menuBtn.addEventListener('click', () => setMenuOpen(contextMenu.hidden));

contextMenu.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});

function onOutsideMenuClick(event) {
  if (!contextMenu.contains(event.target) && !menuBtn.contains(event.target)) {
    setMenuOpen(false);
  }
}

document.addEventListener('click', onOutsideMenuClick);
document.addEventListener('focusin', onOutsideMenuClick);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !contextMenu.hidden) {
    setMenuOpen(false);
    menuBtn.focus();
  }
});

window.matchMedia('(min-width: 1440px)').addEventListener('change', () => {
  setMenuOpen(false);
});

const navLinks = document.querySelectorAll('.nav-list-link');
const sections = Array.from(navLinks)
  .map(link => document.getElementById(link.hash.slice(1)))
  .filter(Boolean);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    navLinks.forEach(link => {
      if (link.hash === '#' + entry.target.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  });
}, { rootMargin: '-80px 0px -50% 0px' });

sections.forEach(section => observer.observe(section));
