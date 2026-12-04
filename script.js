const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections when they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

// Reading progress bar.
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.getElementById('progress').style.width = `${progress}%`;
}, { passive: true });

// Rotating professional interests.
const roles = ['مهتم بالذكاء الاصطناعي', 'باحث في الأمن السيبراني', 'مطور ومهتم بالخوارزميات', 'شغوف بالبحث العلمي'];
const typed = document.getElementById('typed');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  typed.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 85);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1500);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 38);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();
