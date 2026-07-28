// PortfolioCraft — Live Preview renderer (shared between builder + preview.html)
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const link = (u) => /^https?:\/\//i.test(u) ? u : (u ? 'https://' + u : '#');
  const has = (arr) => Array.isArray(arr) && arr.length > 0;

  function initials(name) {
    return (name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }

  function socialLinks(d) {
    const items = [
      { k: 'github', i: 'github' }, { k: 'linkedin', i: 'linkedin' },
      { k: 'twitter', i: 'twitter-x' }, { k: 'website', i: 'globe' },
      { k: 'email', i: 'envelope', href: (v) => 'mailto:' + v }
    ];
    return items.filter(x => d[x.k]).map(x => {
      const href = x.href ? x.href(d[x.k]) : link(d[x.k]);
      return `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${x.k}"><i class="bi bi-${x.i}"></i></a>`;
    }).join('');
  }

  function heroSection(d) {
    const avatar = d.avatar
      ? `<img class="pv-avatar" src="${esc(d.avatar)}" alt="${esc(d.fullName)}" />`
      : `<div class="pv-avatar">${esc(initials(d.fullName || 'You'))}</div>`;
    return `
      <section class="pv-section pv-hero pv-container">
        <div>
          <div class="pv-tag">${esc(d.profession || 'Your Profession')}</div>
          <h1 class="pv-h1">${esc(d.fullName || 'Your Name')}</h1>
          <p class="pv-lead">${esc(d.bio || 'A short bio about yourself. Update this in the builder to see it live.')}</p>
          <div class="pv-cta-row">
            ${d.resumeUrl || d.resumeText ? `<a class="pv-btn" href="${esc(link(d.resumeUrl))}" target="_blank"><i class="bi bi-download"></i> ${esc(d.resumeText || 'Download Resume')}</a>` : ''}
            ${d.email ? `<a class="pv-btn ghost" href="mailto:${esc(d.email)}"><i class="bi bi-envelope"></i> Contact me</a>` : ''}
          </div>
          <div class="pv-social">${socialLinks(d)}</div>
        </div>
        <div>${avatar}</div>
      </section>
    `;
  }

  function aboutContact(d) {
    if (!d.address && !d.phone && !d.email) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Get in touch</h2>
        <div class="pv-grid grid-3">
          ${d.email ? `<div class="pv-card"><i class="bi bi-envelope" style="color:var(--p);font-size:22px"></i><h3 style="font-size:1rem;margin:10px 0 4px">Email</h3><p style="margin:0;opacity:.8">${esc(d.email)}</p></div>` : ''}
          ${d.phone ? `<div class="pv-card"><i class="bi bi-telephone" style="color:var(--p);font-size:22px"></i><h3 style="font-size:1rem;margin:10px 0 4px">Phone</h3><p style="margin:0;opacity:.8">${esc(d.phone)}</p></div>` : ''}
          ${d.address ? `<div class="pv-card"><i class="bi bi-geo-alt" style="color:var(--p);font-size:22px"></i><h3 style="font-size:1rem;margin:10px 0 4px">Location</h3><p style="margin:0;opacity:.8">${esc(d.address)}</p></div>` : ''}
        </div>
      </section>`;
  }

  function skillsSection(d) {
    if (!has(d.skills)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Skills</h2>
        <div>${d.skills.map(s => `<span class="pv-tag" style="font-size:14px;padding:8px 16px">${esc(s)}</span>`).join('')}</div>
      </section>`;
  }

  function educationSection(d) {
    if (!has(d.education)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Education</h2>
        <div>${d.education.map(e => `
          <div class="pv-list-item">
            <div class="pv-role">
              <div>
                <strong style="font-size:1.05rem">${esc(e.degree || 'Degree')}</strong>
                <div style="opacity:.75">${esc(e.institute || 'Institute')}</div>
              </div>
              <span class="pv-when">${esc(e.year || '')}</span>
            </div>
            ${e.description ? `<p style="margin:8px 0 0;opacity:.8">${esc(e.description)}</p>` : ''}
          </div>`).join('')}
        </div>
      </section>`;
  }

  function experienceSection(d) {
    if (!has(d.experience)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Experience</h2>
        <div>${d.experience.map(x => `
          <div class="pv-list-item">
            <div class="pv-role">
              <div>
                <strong style="font-size:1.05rem">${esc(x.position || 'Position')}</strong>
                <div style="opacity:.75">${esc(x.company || 'Company')}</div>
              </div>
              <span class="pv-when">${esc(x.duration || '')}</span>
            </div>
            ${x.description ? `<p style="margin:8px 0 0;opacity:.8">${esc(x.description)}</p>` : ''}
          </div>`).join('')}
        </div>
      </section>`;
  }

  function projectsSection(d) {
    if (!has(d.projects)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Projects</h2>
        <div class="pv-grid grid-2">${d.projects.map(p => `
          <div class="pv-card">
            ${p.image ? `<img class="pv-proj-img" src="${esc(p.image)}" alt="${esc(p.title)}" />` : `<div class="pv-proj-img"></div>`}
            <strong style="font-size:1.1rem;display:block;margin-bottom:6px">${esc(p.title || 'Project title')}</strong>
            <p style="margin:0 0 8px;opacity:.8;font-size:.95rem">${esc(p.description || '')}</p>
            <div>${(p.tech || '').split(',').filter(Boolean).map(t => `<span class="pv-tag">${esc(t.trim())}</span>`).join('')}</div>
            <div class="pv-proj-links">
              ${p.demo ? `<a href="${esc(link(p.demo))}" target="_blank"><i class="bi bi-box-arrow-up-right"></i> Live Demo</a>` : ''}
              ${p.github ? `<a href="${esc(link(p.github))}" target="_blank"><i class="bi bi-github"></i> Code</a>` : ''}
            </div>
          </div>`).join('')}
        </div>
      </section>`;
  }

  function servicesSection(d) {
    if (!has(d.services)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Services</h2>
        <div class="pv-grid grid-3">${d.services.map(s => `
          <div class="pv-card">
            <i class="bi bi-${esc(s.icon || 'stars')}" style="color:var(--p);font-size:26px"></i>
            <h3 style="font-size:1.05rem;margin:10px 0 6px">${esc(s.title || 'Service')}</h3>
            <p style="margin:0;opacity:.8;font-size:.95rem">${esc(s.description || '')}</p>
          </div>`).join('')}
        </div>
      </section>`;
  }

  function testimonialsSection(d) {
    if (!has(d.testimonials)) return '';
    return `
      <section class="pv-section pv-container">
        <h2 class="pv-h2">Testimonials</h2>
        <div class="pv-grid grid-2">${d.testimonials.map(t => `
          <div class="pv-card">
            <div style="color:#f5b301;margin-bottom:6px">${'★'.repeat(5)}</div>
            <p class="pv-quote">"${esc(t.review || '...')}"</p>
            <div class="pv-testimonial-who">
              ${t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" />` : `<div class="pv-testimonial-avatar">${esc(initials(t.name))}</div>`}
              <div>
                <strong>${esc(t.name || 'Client name')}</strong>
                <div style="opacity:.7;font-size:.85rem">${esc(t.position || '')}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </section>`;
  }

  function nav(d) {
    return `
      <nav class="pv-nav pv-container" style="max-width:100%;padding-left:24px;padding-right:24px">
        <div class="pv-brand">${esc(d.fullName || 'Your Name')}</div>
        <div class="d-none d-md-block">
          <a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a>
        </div>
      </nav>`;
  }

  function footer(d) {
    return `<footer class="pv-footer">© ${new Date().getFullYear()} ${esc(d.fullName || 'Your Name')} — Built with PortfolioCraft</footer>`;
  }

  function render(root, data, template) {
    root.setAttribute('data-template', template || 'modern-dark');
    const d = data || {};
    const isEmpty = !d.fullName && !d.bio && !has(d.skills) && !has(d.projects);

    if (isEmpty) {
      root.innerHTML = `
        <div class="pv-empty">
          <i class="bi bi-magic"></i>
          <h3 style="margin:0 0 6px">Start typing to build your portfolio</h3>
          <p style="margin:0;opacity:.7">Your live preview will appear here as you fill in the form.</p>
        </div>`;
      return;
    }

    root.innerHTML = [
      nav(d),
      heroSection(d),
      skillsSection(d),
      experienceSection(d),
      projectsSection(d),
      servicesSection(d),
      educationSection(d),
      testimonialsSection(d),
      aboutContact(d),
      footer(d)
    ].join('');

    // GSAP scroll-reveal within preview
    if (window.gsap) {
      gsap.from(root.querySelectorAll('.pv-section'), { opacity: 0, y: 20, duration: .5, stagger: .06, ease: 'power2.out' });
    }
  }

  function applyCustomization(root, c) {
    c = c || {};
    if (c.primary) root.style.setProperty('--p', c.primary);
    if (c.secondary) root.style.setProperty('--s', c.secondary);
    if (c.font) root.style.setProperty('--pf', `'${c.font}', sans-serif`);
    if (c.radius != null) root.style.setProperty('--r', c.radius + 'px');
    if (c.spacing != null) root.style.setProperty('--gap', c.spacing + 'px');
    if (c.width) {
      const w = c.width === 'narrow' ? '880px' : c.width === 'wide' ? '1280px' : '1080px';
      root.style.setProperty('--pw', w);
    }
    if (c.cardStyle) root.setAttribute('data-cardstyle', c.cardStyle);
    if (c.mode) root.setAttribute('data-mode', c.mode);
  }

  window.PC_Preview = { render, applyCustomization };
})();
