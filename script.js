const navbar = document.querySelector('.navbar');
const toggle = document.getElementById('toggle');
const links = document.querySelectorAll('#menu a');
const sections = document.querySelectorAll('main section');

// Mobile menu
function setMenu(open) {
  navbar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!navbar.classList.contains('open')));
links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// Highlight the current section in the menu
function highlight() {
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) current = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', highlight, { passive: true });
highlight();

// Fade cards in as they scroll into view
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.remove('hidden');
      observer.unobserve(el);
      // Remove the slow transition afterwards so hover stays quick
      setTimeout(() => el.classList.remove('reveal'), 700);
    });
  });
  document.querySelectorAll('.card, .certs li').forEach((el) => {
    el.classList.add('hidden', 'reveal');
    observer.observe(el);
  });
}
