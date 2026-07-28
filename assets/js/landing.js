// PortfolioCraft — Landing page animations (GSAP)
gsap.registerPlugin(ScrollTrigger);

// Hero animation
const heroTl = gsap.timeline({ delay: 0.4, defaults: { ease: 'power3.out' } });
heroTl
  .from('.glass-badge', { y: 20, opacity: 0, duration: .6 })
  .from('.hero-title', { y: 40, opacity: 0, duration: .9 }, '-=.3')
  .from('.hero-sub', { y: 20, opacity: 0, duration: .7 }, '-=.5')
  .from('.hero-cta > *', { y: 20, opacity: 0, duration: .5, stagger: .1 }, '-=.4')
  .from('.hero-stats > *', { y: 20, opacity: 0, duration: .5, stagger: .12 }, '-=.3')
  .from('.hero-mock', { x: 60, opacity: 0, duration: 1, ease: 'power4.out' }, '-=1');

gsap.to('.orb-1', { y: 40, x: 30, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
gsap.to('.orb-2', { y: -30, x: -20, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
gsap.to('.orb-3', { y: 20, x: -40, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

// Reveal on scroll
document.querySelectorAll('[data-reveal]').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    y: 40, opacity: 0, duration: .8, ease: 'power3.out'
  });
});

// Counter animation
document.querySelectorAll('.stat-num').forEach(el => {
  const target = +el.dataset.count;
  const obj = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => gsap.to(obj, {
      v: target, duration: 2, ease: 'power2.out',
      onUpdate: () => el.textContent = Math.floor(obj.v).toLocaleString() + (target === 98 ? '%' : (target > 100 ? '+' : ''))
    })
  });
});

// Feature card hover tilt
document.querySelectorAll('.feature, .step, .quote, .tpl-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    gsap.to(card, { rotateY: x * 6, rotateX: -y * 6, transformPerspective: 800, duration: .4 });
  });
  card.addEventListener('mouseleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: .5 }));
});

// Typewriter
const phrases = ['Frontend Developer', 'UI/UX Designer', 'Full-Stack Engineer', 'Creative Coder'];
const tw = document.getElementById('typewriter');
if (tw) {
  let pi = 0, ci = 0, del = false;
  const tick = () => {
    const w = phrases[pi];
    tw.textContent = w.substring(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(tick, 90); }
    else if (del && ci > 0) { ci--; setTimeout(tick, 40); }
    else { del = !del; if (!del) pi = (pi + 1) % phrases.length; setTimeout(tick, 1200); }
  };
  tick();
}
