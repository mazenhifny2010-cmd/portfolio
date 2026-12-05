
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

function onScroll() {
  backToTop.classList.toggle('show', window.scrollY > 300);

  let current = sections[0].id;
  sections.forEach(section => {
    const top = section.offsetTop - 80;
    if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
      current = section.id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = sections[sections.length - 1].id;
  }

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll);
onScroll();

const form = document.getElementById('contactForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  feedback.textContent = `Thanks ${name}! Your form was submitted.`;
  feedback.classList.remove('d-none');
  form.reset();
  setTimeout(() => feedback.classList.add('d-none'), 5000);
});

navLinks.forEach(link => link.addEventListener('click', () => {
  const menu = document.getElementById('menu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
