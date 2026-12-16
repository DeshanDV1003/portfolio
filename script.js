// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const navbar = document.getElementById('navbar');
menuBtn.addEventListener('click', () => {
  const open = navbar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.innerHTML = open ? "<i class='bx bx-x'></i>" : "<i class='bx bx-menu'></i>";
});
navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navbar.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.innerHTML = "<i class='bx bx-menu'></i>";
}));

// Sticky header + active link
const header = document.getElementById('header');
const links = [...navbar.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  const y = window.scrollY + 120;
  let current = null;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Typing effect
const roles = ['Software Engineer', '.NET Developer', 'ERP Systems Engineer', 'MLOps & AI Enthusiast'];
const typedEl = document.getElementById('typed');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  typedEl.textContent = roles[0];
} else {
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    typedEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1400); }
    else { deleting = false; r = (r + 1) % roles.length; }
    setTimeout(tick, deleting ? 45 : 85);
  })();
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form — same Google Sheet + EmailJS endpoints as the previous site
const scriptURL = 'https://script.google.com/macros/s/AKfycbxsWjTNU04lGM7fOdUF15UiWlSwSyQmiFPJm2n5TO1BysjhmlcfukRv9ET_ezRi53Y/exec';
const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('status-message');
const submitBtn = document.getElementById('submit');
if (window.emailjs) emailjs.init({ publicKey: 'mewqWRi82ojIqvWox' });

form.addEventListener('submit', async e => {
  e.preventDefault();
  submitBtn.disabled = true;
  statusMessage.textContent = 'Sending…';
  const data = new FormData(form);
  const params = {
    name: data.get('full-name'),
    email: data.get('email'),
    subject: data.get('subject'),
    phone: data.get('mobile-number'),
    message: data.get('message'),
  };
  try {
    const jobs = [fetch(scriptURL, { method: 'POST', body: data }).then(r => { if (!r.ok) throw new Error(r.status); })];
    if (window.emailjs) jobs.push(emailjs.send('service_jg2ftjl', 'template_ajsizh9', params));
    const results = await Promise.allSettled(jobs);
    if (results.every(r => r.status === 'rejected')) throw new Error('send failed');
    statusMessage.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
    form.reset();
  } catch (err) {
    statusMessage.textContent = 'Something went wrong. Please email me directly at deshanvimukthi482@gmail.com.';
  } finally {
    submitBtn.disabled = false;
  }
});
