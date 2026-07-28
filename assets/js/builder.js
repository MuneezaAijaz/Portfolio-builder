// PortfolioCraft — Builder logic
(function () {
  // ---------- State ----------
  const STORAGE = 'pc-data';
  const CUSTOM = 'pc-custom';

  const defaultData = {
    fullName: '', profession: '', bio: '', avatar: '',
    resumeText: 'Download Resume', resumeUrl: '',
    email: '', phone: '', address: '', website: '',
    linkedin: '', github: '', twitter: '',
    skills: [],
    education: [], experience: [], projects: [],
    services: [], testimonials: []
  };
  const defaultCustom = {
    template: 'modern-dark',
    primary: '#7c5cff', secondary: '#22d3ee',
    font: 'Inter', radius: 14, spacing: 80,
    cardStyle: 'glass', width: 'normal', mode: 'dark'
  };

  let data = loadJSON(STORAGE, defaultData);
  let custom = loadJSON(CUSTOM, defaultCustom);

  function loadJSON(k, fb) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ? Object.assign({}, fb, v) : Object.assign({}, fb); }
    catch { return Object.assign({}, fb); }
  }

  const save = debounce(() => {
    localStorage.setItem(STORAGE, JSON.stringify(data));
    localStorage.setItem(CUSTOM, JSON.stringify(custom));
    const s = document.getElementById('saveStatus');
    if (s) { s.textContent = 'Auto-saved just now'; s.style.color = 'var(--success)'; }
  }, 350);

  function debounce(fn, t) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), t); }; }

  // ---------- Preview render ----------
  const previewEl = document.getElementById('livePreview');
  function repaint() {
    window.PC_Preview.applyCustomization(previewEl, custom);
    window.PC_Preview.render(previewEl, data, custom.template);
    const slug = (data.fullName || 'you').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'you';
    document.getElementById('urlSlug').textContent = slug;
  }

  // ---------- Steps ----------
  const stepList = [
    { key: 'personal', label: 'Personal', icon: 'person' },
    { key: 'contact', label: 'Contact', icon: 'envelope' },
    { key: 'skills', label: 'Skills', icon: 'stars' },
    { key: 'education', label: 'Education', icon: 'mortarboard' },
    { key: 'experience', label: 'Experience', icon: 'briefcase' },
    { key: 'projects', label: 'Projects', icon: 'kanban' },
    { key: 'services', label: 'Services', icon: 'gear' },
    { key: 'testimonials', label: 'Testimonials', icon: 'chat-quote' }
  ];
  let currentStep = 0;
  const chipsEl = document.getElementById('stepChips');
  stepList.forEach((s, i) => {
    const chip = document.createElement('div');
    chip.className = 'step-chip' + (i === 0 ? ' active' : '');
    chip.innerHTML = `<i class="bi bi-${s.icon} me-1"></i>${s.label}`;
    chip.addEventListener('click', () => goToStep(i));
    chipsEl.appendChild(chip);
  });
  function goToStep(i) {
    currentStep = Math.max(0, Math.min(stepList.length - 1, i));
    document.querySelectorAll('.form-step').forEach((el, idx) => el.classList.toggle('active', el.dataset.step === stepList[currentStep].key));
    chipsEl.querySelectorAll('.step-chip').forEach((c, idx) => c.classList.toggle('active', idx === currentStep));
    document.getElementById('progressBar').style.width = ((currentStep + 1) / stepList.length * 100) + '%';
    document.getElementById('prevStep').disabled = currentStep === 0;
    document.getElementById('nextStep').innerHTML = currentStep === stepList.length - 1
      ? '<i class="bi bi-check2-circle me-1"></i> Finish'
      : 'Next <i class="bi bi-arrow-right"></i>';
  }
  document.getElementById('nextStep').addEventListener('click', () => {
    if (currentStep === stepList.length - 1) { window.pc.toast('Portfolio complete! Preview is ready.'); return; }
    goToStep(currentStep + 1);
  });
  document.getElementById('prevStep').addEventListener('click', () => goToStep(currentStep - 1));
  goToStep(0);

  // ---------- Simple form fields ----------
  const form = document.getElementById('builderForm');
  form.querySelectorAll('input[name], textarea[name]').forEach(inp => {
    if (data[inp.name] != null) inp.value = data[inp.name];
    inp.addEventListener('input', () => {
      data[inp.name] = inp.value;
      // char counter
      if (inp.hasAttribute('data-counter')) {
        const c = document.querySelector(`[data-counter-for="${inp.name}"]`);
        if (c) c.textContent = inp.value.length;
      }
      save(); repaint();
    });
    if (inp.hasAttribute('data-counter')) {
      const c = document.querySelector(`[data-counter-for="${inp.name}"]`);
      if (c) c.textContent = (inp.value || '').length;
    }
  });

  // Image upload → dataURL
  form.querySelectorAll('input[type=file][data-image]').forEach(inp => {
    inp.addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { data[inp.dataset.image] = r.result; save(); repaint(); };
      r.readAsDataURL(f);
    });
  });

  // ---------- Skills (chip input) ----------
  const skillsInput = document.getElementById('skillsInput');
  const skillsField = skillsInput.querySelector('input');
  function renderSkills() {
    skillsInput.querySelectorAll('.chip').forEach(x => x.remove());
    data.skills.forEach((s, i) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.innerHTML = `${s}<span class="rm" data-i="${i}">×</span>`;
      skillsInput.insertBefore(chip, skillsField);
    });
    skillsInput.querySelectorAll('.rm').forEach(x => x.addEventListener('click', () => {
      data.skills.splice(+x.dataset.i, 1); save(); repaint(); renderSkills();
    }));
  }
  skillsField.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ',') && skillsField.value.trim()) {
      e.preventDefault();
      const v = skillsField.value.trim().replace(/,$/, '');
      if (v && !data.skills.includes(v)) { data.skills.push(v); save(); repaint(); renderSkills(); }
      skillsField.value = '';
    }
  });
  renderSkills();

  // ---------- Repeaters ----------
  const repeaters = {
    education: {
      list: 'eduList',
      fields: [
        { k: 'institute', label: 'Institute', placeholder: 'MIT' },
        { k: 'degree', label: 'Degree', placeholder: 'BSc Computer Science' },
        { k: 'year', label: 'Year', placeholder: '2019 – 2023' },
        { k: 'description', label: 'Description', placeholder: 'Focus areas, achievements...', textarea: true }
      ]
    },
    experience: {
      list: 'expList',
      fields: [
        { k: 'company', label: 'Company', placeholder: 'Google' },
        { k: 'position', label: 'Position', placeholder: 'Frontend Engineer' },
        { k: 'duration', label: 'Duration', placeholder: '2022 – Present' },
        { k: 'description', label: 'Description', placeholder: 'What you built and shipped...', textarea: true }
      ]
    },
    projects: {
      list: 'projList',
      fields: [
        { k: 'title', label: 'Title', placeholder: 'PortfolioCraft' },
        { k: 'description', label: 'Description', placeholder: 'A portfolio builder that...', textarea: true },
        { k: 'tech', label: 'Technologies (comma-separated)', placeholder: 'HTML, CSS, JS' },
        { k: 'demo', label: 'Live demo URL', placeholder: 'https://...' },
        { k: 'github', label: 'GitHub URL', placeholder: 'https://github.com/...' },
        { k: 'image', label: 'Project image', file: true }
      ]
    },
    services: {
      list: 'svcList',
      fields: [
        { k: 'title', label: 'Service title', placeholder: 'Landing Page Development' },
        { k: 'description', label: 'Description', placeholder: 'What you offer...', textarea: true },
        { k: 'icon', label: 'Icon name (Bootstrap Icons)', placeholder: 'stars, code-slash, palette...' }
      ]
    },
    testimonials: {
      list: 'testList',
      fields: [
        { k: 'name', label: 'Name', placeholder: 'John Doe' },
        { k: 'position', label: 'Position', placeholder: 'CEO at Acme' },
        { k: 'review', label: 'Review', placeholder: 'Working with you was...', textarea: true },
        { k: 'photo', label: 'Photo', file: true }
      ]
    }
  };

  function renderRepeater(key) {
    const cfg = repeaters[key];
    const wrap = document.getElementById(cfg.list);
    wrap.innerHTML = '';
    data[key].forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'repeater-item';
      el.innerHTML = `
        <button type="button" class="btn btn-sm btn-icon glass-btn rm-btn text-danger" title="Remove"><i class="bi bi-x-lg"></i></button>
        ${cfg.fields.map(f => `
          <div class="mb-2">
            <label class="form-label" style="font-size:.82rem">${f.label}</label>
            ${f.textarea
              ? `<textarea class="form-control" data-key="${f.k}" placeholder="${f.placeholder || ''}">${item[f.k] || ''}</textarea>`
              : f.file
                ? `<input type="file" accept="image/*" class="form-control" data-key="${f.k}" />`
                : `<input class="form-control" data-key="${f.k}" placeholder="${f.placeholder || ''}" value="${(item[f.k] || '').replace(/"/g, '&quot;')}" />`}
            ${f.file && item[f.k] ? `<img src="${item[f.k]}" alt="" style="height:44px;margin-top:6px;border-radius:8px"/>` : ''}
          </div>
        `).join('')}
      `;
      wrap.appendChild(el);
      el.querySelector('.rm-btn').addEventListener('click', () => {
        data[key].splice(idx, 1); save(); repaint(); renderRepeater(key);
      });
      el.querySelectorAll('[data-key]').forEach(inp => {
        if (inp.type === 'file') {
          inp.addEventListener('change', e => {
            const f = e.target.files[0]; if (!f) return;
            const r = new FileReader();
            r.onload = () => { item[inp.dataset.key] = r.result; save(); repaint(); renderRepeater(key); };
            r.readAsDataURL(f);
          });
        } else {
          inp.addEventListener('input', () => { item[inp.dataset.key] = inp.value; save(); repaint(); });
        }
      });
    });
  }
  Object.keys(repeaters).forEach(renderRepeater);

  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.add;
      const empty = {};
      repeaters[key].fields.forEach(f => empty[f.k] = '');
      data[key].push(empty);
      save(); repaint(); renderRepeater(key);
      window.pc.toast(`Added new ${key.slice(0, -1)}`);
    });
  });

  // ---------- Customization ----------
  function initSwatches(containerId, prop, pickerId) {
    const cont = document.getElementById(containerId);
    const picker = document.getElementById(pickerId);
    cont.querySelectorAll('.color-swatch').forEach(sw => {
      if (custom[prop] === sw.dataset.color) { cont.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active')); sw.classList.add('active'); }
      sw.addEventListener('click', () => {
        cont.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        sw.classList.add('active');
        custom[prop] = sw.dataset.color;
        if (picker) picker.value = sw.dataset.color;
        save(); repaint();
      });
    });
    picker.value = custom[prop];
    picker.addEventListener('input', () => {
      cont.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      custom[prop] = picker.value; save(); repaint();
    });
  }
  initSwatches('primaryColors', 'primary', 'primaryPick');
  initSwatches('secondaryColors', 'secondary', 'secondaryPick');

  // Template picker
  const tplPicker = document.getElementById('tplPicker');
  tplPicker.querySelectorAll('.tpl-thumb').forEach(t => {
    if (custom.template === t.dataset.tpl) { tplPicker.querySelectorAll('.tpl-thumb').forEach(x => x.classList.remove('active')); t.classList.add('active'); }
    t.addEventListener('click', () => {
      tplPicker.querySelectorAll('.tpl-thumb').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      custom.template = t.dataset.tpl; save(); repaint();
      window.pc.toast(`Template: ${t.textContent.trim()}`);
    });
  });

  // Font / radius / card / width / spacing / mode
  const fontSel = document.getElementById('fontSelect'); fontSel.value = custom.font;
  fontSel.addEventListener('change', () => { custom.font = fontSel.value; save(); repaint(); });

  const rangeR = document.getElementById('radiusRange'); rangeR.value = custom.radius;
  document.getElementById('radiusVal').textContent = custom.radius + 'px';
  rangeR.addEventListener('input', () => { custom.radius = +rangeR.value; document.getElementById('radiusVal').textContent = custom.radius + 'px'; save(); repaint(); });

  const cardSel = document.getElementById('cardStyle'); cardSel.value = custom.cardStyle;
  cardSel.addEventListener('change', () => { custom.cardStyle = cardSel.value; save(); repaint(); });

  const widthSel = document.getElementById('widthSelect'); widthSel.value = custom.width;
  widthSel.addEventListener('change', () => { custom.width = widthSel.value; save(); repaint(); });

  const spaceR = document.getElementById('spacingRange'); spaceR.value = custom.spacing;
  document.getElementById('spacingVal').textContent = custom.spacing + 'px';
  spaceR.addEventListener('input', () => { custom.spacing = +spaceR.value; document.getElementById('spacingVal').textContent = custom.spacing + 'px'; save(); repaint(); });

  const modeSel = document.getElementById('previewMode'); modeSel.value = custom.mode;
  modeSel.addEventListener('change', () => { custom.mode = modeSel.value; save(); repaint(); });

  // Device buttons
  document.querySelectorAll('.device-btns [data-device]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.device-btns [data-device]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const d = btn.dataset.device;
      const wrap = document.querySelector('.preview-wrap');
      wrap.style.maxWidth = d === 'mobile' ? '440px' : d === 'tablet' ? '820px' : '';
      wrap.style.margin = d === 'desktop' ? '' : '0 auto';
    });
  });

  // ---------- Toolbar actions ----------
  document.getElementById('saveBtn').addEventListener('click', () => { save.flush?.(); localStorage.setItem(STORAGE, JSON.stringify(data)); localStorage.setItem(CUSTOM, JSON.stringify(custom)); window.pc.toast('Saved to browser storage'); });
  document.getElementById('clearBtn').addEventListener('click', () => {
    if (!confirm('Clear all your portfolio data? This cannot be undone.')) return;
    localStorage.removeItem(STORAGE); localStorage.removeItem(CUSTOM);
    data = JSON.parse(JSON.stringify(defaultData)); custom = JSON.parse(JSON.stringify(defaultCustom));
    location.reload();
  });
  document.getElementById('copyLink').addEventListener('click', () => {
    const slug = (data.fullName || 'you').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'you';
    const url = `https://portfoliocraft.app/${slug}`;
    navigator.clipboard?.writeText(url).then(() => window.pc.toast('Link copied: ' + url))
      .catch(() => window.pc.toast(url));
  });
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  // ---------- Initial paint ----------
  repaint();

  // GSAP: intro animation
  if (window.gsap) {
    gsap.from('.panel, .preview-wrap', { opacity: 0, y: 24, duration: .7, stagger: .1, ease: 'power3.out', delay: .3 });
  }
})();
