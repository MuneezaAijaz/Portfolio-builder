// PortfolioCraft — Common utilities
window.pc = window.pc || {};

// ==== Loader
window.addEventListener('load', () => {
  const l = document.getElementById('loader');
  if (l) setTimeout(() => l.classList.add('hidden'), 500);
});

// ==== Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ==== Theme toggle (with memory)
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('pc-theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
if (themeToggle) {
  const setIcon = t => themeToggle.innerHTML = `<i class="bi bi-${t === 'dark' ? 'sun' : 'moon-stars'}"></i>`;
  setIcon(savedTheme);
  themeToggle.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    localStorage.setItem('pc-theme', cur);
    setIcon(cur);
  });
}

// ==== Navbar scroll state
const nav = document.getElementById('mainNav');
const toTop = document.getElementById('toTop');
const scrollProg = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (nav) nav.classList.toggle('scrolled', y > 30);
  if (toTop) toTop.classList.toggle('show', y > 500);
  if (scrollProg) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollProg.style.width = ((y / h) * 100) + '%';
  }
  // active nav
  document.querySelectorAll('section[id]').forEach(sec => {
    const link = document.querySelector(`.navbar-nav .nav-link[href="#${sec.id}"]`);
    if (!link) return;
    const top = sec.offsetTop - 100;
    if (y >= top && y < top + sec.offsetHeight) {
      document.querySelectorAll('.navbar-nav .nav-link').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ==== Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==== Toast
window.pc.toast = (msg, type = 'info') => {
  const el = document.getElementById('toast');
  if (!el) return alert(msg);
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.pc._toastT);
  window.pc._toastT = setTimeout(() => el.classList.remove('show'), 2400);
};

// ==== ID helper
window.pc.uid = () => Math.random().toString(36).slice(2, 10);
