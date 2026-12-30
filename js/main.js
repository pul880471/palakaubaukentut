(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const WALLS = ['breeze', 'sage', 'warm'];

  document.addEventListener('DOMContentLoaded', () => {
    setYear();
    initTheme();
    initWall();
    initMobileDrawer();
    initClock();
    renderOverview();
    renderFeatured();
    initProjects();
    initRigs();
    initSkills();
    renderTimeline();
    renderGarage();
    renderContacts();
    initWorkspaceSpy();
    initLauncherAndShell();
  });

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v);
      });
    }
    if (children) {
      children.forEach(c => {
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else if (c) node.appendChild(c);
      });
    }
    return node;
  }

  function appendPillCounts(container, items, getKey) {
    if (!container) return;
    container.querySelectorAll('button[data-filter]').forEach(btn => {
      const f = btn.dataset.filter;
      const count = f === 'all' ? items.length : items.filter(i => getKey(i) === f).length;
      btn.querySelector('.pill-count')?.remove();
      btn.appendChild(el('span', { class: 'pill-count', text: String(count) }));
    });
  }

  async function copyToClipboard(text, btn, defaultLabel) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    btn.textContent = 'Copied';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = defaultLabel;
      btn.classList.remove('copied');
    }, 1500);
  }

  function setYear() {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');
    if (!btn || !label) return;

    function sync() {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      label.textContent = dark ? 'Light' : 'Dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    btn.addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('pul-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('pul-theme', 'dark');
      }
      sync();
    });

    sync();
  }

  /* ---------- Wallpaper Tint Switcher ---------- */
  function initWall() {
    const btn = document.getElementById('wall-toggle');
    const label = document.getElementById('wall-label');
    if (!btn || !label) return;

    function sync() {
      const cur = document.documentElement.getAttribute('data-wall') || 'breeze';
      label.textContent = cur.charAt(0).toUpperCase() + cur.slice(1);
    }

    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-wall') || 'breeze';
      const next = WALLS[(WALLS.indexOf(cur) + 1) % WALLS.length];
      document.documentElement.setAttribute('data-wall', next);
      localStorage.setItem('pul-wall', next);
      sync();
    });

    sync();
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileDrawer() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function close() {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }

    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });

    drawer.querySelectorAll('a, button').forEach(item => {
      item.addEventListener('click', close);
    });
  }

  /* ---------- System Tray Clock (Makassar / WITA) ---------- */
  function initClock() {
    const clock = document.getElementById('local-clock');
    if (!clock) return;

    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: DATA.profile.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    function tick() {
      clock.textContent = `${fmt.format(new Date())} ${DATA.profile.tzLabel}`;
    }

    tick();
    setInterval(tick, 15000);
  }

  /* ---------- Overview Tiles & Focus Grid ---------- */
  function renderOverview() {
    const tilesWrap = document.getElementById('overview-tiles');
    if (tilesWrap && DATA.overviewTiles) {
      DATA.overviewTiles.forEach(t => {
        tilesWrap.appendChild(
          el('div', { class: 'ctrl-tile' }, [
            el('div', { class: 'ctrl-kicker', text: t.kicker }),
            el('div', { class: 'ctrl-val', text: t.value }),
            el('div', { class: 'ctrl-sub', text: t.sub })
          ])
        );
      });
    }

    const focusWrap = document.getElementById('focus-grid');
    if (focusWrap && DATA.focusAreas) {
      DATA.focusAreas.forEach(f => {
        focusWrap.appendChild(
          el('div', { class: 'focus-item' }, [
            el('h3', { text: f.title }),
            el('p', { text: f.body })
          ])
        );
      });
    }
  }

  /* ---------- Featured Tabbed Windows (Auralis & Peripheral Hub) ---------- */
  function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid || !DATA.featured) return;

    DATA.featured.forEach(f => {
      const bulletList = el('ul', { class: 'tab-bullets' });

      function showTab(index) {
        bulletList.innerHTML = '';
        f.tabs[index].items.forEach(txt => bulletList.appendChild(el('li', { text: txt })));
      }

      const tabBar = el('div', { class: 'seg-tabs', role: 'tablist' });
      f.tabs.forEach((t, idx) => {
        const btn = el('button', {
          type: 'button',
          class: `seg-tab${idx === 0 ? ' active' : ''}`,
          role: 'tab',
          'aria-selected': idx === 0 ? 'true' : 'false',
          text: t.label
        });
        btn.addEventListener('click', () => {
          tabBar.querySelectorAll('.seg-tab').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          showTab(idx);
        });
        tabBar.appendChild(btn);
      });

      showTab(0);

      const metrics = el('div', { class: 'metric-strip' }, f.metrics.map(m =>
        el('div', { class: 'metric-box' }, [
          el('div', { class: 'metric-k', text: m.k }),
          el('div', { class: 'metric-v', text: m.v })
        ])
      ));

      const foot = el('div', { class: 'feat-foot' }, [
        el('span', { text: `${f.tag} · ${f.year}` }),
        f.linkUrl
          ? el('a', { href: f.linkUrl, target: '_blank', rel: 'noopener noreferrer', text: `${f.linkLabel} →` })
          : el('span', { text: f.linkLabel })
      ]);

      const card = el('article', { class: 'win' }, [
        el('div', { class: 'win-bar' }, [
          el('span', { class: 'win-title' }, [
            el('span', { class: 'win-badge-dot', 'aria-hidden': 'true' }),
            f.title
          ]),
          el('span', { class: `badge badge-${f.visibility}`, text: f.status })
        ]),
        el('div', { class: 'feat-body' }, [
          el('div', { class: 'feat-head' }, [
            el('h3', { text: f.title }),
            el('div', { class: 'feat-sub', text: f.subtitle })
          ]),
          el('p', { class: 'feat-summary', text: f.summary }),
          metrics,
          tabBar,
          bulletList,
          el('div', { class: 'tag-row' }, f.stack.map(s => el('span', { class: 'chip', text: s }))),
          foot
        ])
      ]);

      grid.appendChild(card);
    });
  }

  /* ---------- Other Projects ---------- */
  function initProjects() {
    const grid = document.getElementById('projects-grid');
    const filters = document.getElementById('project-filters');
    if (!grid) return;

    appendPillCounts(filters, DATA.projects, p => p.category);

    function render(filter) {
      grid.innerHTML = '';
      const items = filter === 'all' ? DATA.projects : DATA.projects.filter(p => p.category === filter);

      items.forEach(p => {
        const bodyChildren = [
          el('h3', { text: p.title }),
          el('p', { text: p.summary })
        ];

        if (p.highlights?.length) {
          bodyChildren.push(
            el('details', { class: 'proj-details' }, [
              el('summary', { text: `Details (${p.highlights.length})` }),
              el('ul', null, p.highlights.map(h => el('li', { text: h })))
            ])
          );
        }

        bodyChildren.push(el('div', { class: 'tag-row' }, p.stack.map(t => el('span', { class: 'chip', text: t }))));

        grid.appendChild(
          el('article', { class: 'win' }, [
            el('div', { class: 'win-bar' }, [
              el('span', { class: 'win-title', text: p.tag }),
              el('span', { class: `badge badge-${p.visibility}`, text: `${p.status} · ${p.year}` })
            ]),
            el('div', { class: 'proj-body' }, bodyChildren)
          ])
        );
      });
    }

    filters?.querySelectorAll('.pill').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter);
      });
    });

    render('all');
  }

  /* ---------- Hardware / Rigs ---------- */
  function initRigs() {
    const list = document.getElementById('rigs-list');
    const filters = document.getElementById('rig-filters');
    const countEl = document.getElementById('rigs-count');
    if (!list || !filters) return;

    appendPillCounts(filters, DATA.rigs, r => r.group);

    function render(filter) {
      list.innerHTML = '';
      const items = filter === 'all' ? DATA.rigs : DATA.rigs.filter(r => r.group === filter);
      if (countEl) countEl.textContent = `${items.length} device${items.length === 1 ? '' : 's'}`;

      items.forEach(r => {
        const specGrid = el('div', { class: 'rig-specs' }, r.specs.map(([k, v]) =>
          el('div', { class: 'rig-spec' }, [
            el('span', { class: 'rig-spec-k', text: k }),
            el('span', { class: 'rig-spec-v', text: v })
          ])
        ));

        const actionSlot = el('div', { style: 'justify-self:end;' });
        if (r.copyText) {
          const copyBtn = el('button', { type: 'button', class: 'mini-btn', text: 'Copy spec' });
          copyBtn.addEventListener('click', () => copyToClipboard(r.copyText, copyBtn, 'Copy spec'));
          actionSlot.appendChild(copyBtn);
        }

        list.appendChild(
          el('div', { class: 'rig-row' }, [
            el('div', null, [
              el('div', { class: 'rig-title-line' }, [
                el('span', { class: 'rig-name', text: r.name }),
                el('span', { class: `badge badge-${r.group}`, text: r.badge })
              ]),
              el('p', { class: 'rig-sub', text: r.subtitle })
            ]),
            specGrid,
            actionSlot
          ])
        );
      });
    }

    filters.querySelectorAll('.pill').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter);
      });
    });

    render('all');
  }

  /* ---------- Skills ---------- */
  function initSkills() {
    const list = document.getElementById('skill-list');
    const filters = document.getElementById('skill-filters');
    if (!list || !filters) return;

    let animated = false;

    function render(filter) {
      list.innerHTML = '';
      const items = filter === 'all' ? DATA.skills : DATA.skills.filter(s => s.category === filter);
      items.forEach(s => {
        const fill = el('div', { class: 'skill-fill', 'data-target': `${s.level}%` });
        if (animated) requestAnimationFrame(() => { fill.style.width = `${s.level}%`; });

        list.appendChild(
          el('div', { class: `skill-row${s.level < 50 ? ' is-learning' : ''}` }, [
            el('div', { class: 'skill-top' }, [
              el('span', { class: 'skill-name', text: s.name }),
              el('span', { class: 'skill-pct', text: `${s.level}%` })
            ]),
            el('div', { class: 'skill-track' }, [fill]),
            el('div', { class: 'skill-note', text: s.note })
          ])
        );
      });
    }

    render('all');

    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        animated = true;
        list.querySelectorAll('.skill-fill').forEach(f => { f.style.width = f.dataset.target || '0%'; });
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(list);

    filters.querySelectorAll('.mini-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.mini-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter);
      });
    });
  }

  /* ---------- Timeline ---------- */
  function renderTimeline() {
    const wrap = document.getElementById('timeline');
    if (!wrap) return;
    DATA.timeline.forEach(item => {
      wrap.appendChild(
        el('div', { class: `tl-item ${item.status}` }, [
          el('div', { class: 'tl-period', text: item.period }),
          el('h3', { class: 'tl-title', text: item.title }),
          el('p', { class: 'tl-detail', text: item.detail })
        ])
      );
    });
  }

  /* ---------- Garage ---------- */
  function renderGarage() {
    const wrap = document.getElementById('garage-grid');
    if (!wrap || !DATA.garage) return;

    DATA.garage.forEach(item => {
      const badgeClass = item.kind === 'current' ? 'badge-active' : 'badge-planned';
      const badgeText = item.kind === 'current' ? 'Current' : 'Dream';

      wrap.appendChild(
        el('article', { class: 'win' }, [
          el('div', { class: 'win-bar' }, [
            el('span', { class: 'win-title', text: item.label }),
            el('span', { class: `badge ${badgeClass}`, text: badgeText })
          ]),
          el('div', { class: 'garage-body' }, [
            el('div', { class: 'garage-name', text: item.name }),
            el('p', { class: 'garage-note', text: item.note })
          ])
        ])
      );
    });
  }

  /* ---------- Contacts ---------- */
  function renderContacts() {
    const wrap = document.getElementById('contact-list');
    if (!wrap) return;

    DATA.contacts.forEach(c => {
      const copyBtn = el('button', { type: 'button', class: 'mini-btn', text: 'Copy' });
      copyBtn.addEventListener('click', () => copyToClipboard(c.handle, copyBtn, 'Copy'));

      wrap.appendChild(
        el('div', { class: 'contact-row' }, [
          el('div', null, [
            el('div', { class: 'contact-platform', text: `${c.label} · ${c.note}` }),
            el('a', {
              class: 'contact-handle',
              href: c.url,
              target: '_blank',
              rel: 'noopener noreferrer',
              text: c.handle
            })
          ]),
          el('div', { class: 'contact-btns' }, [
            copyBtn,
            el('a', {
              class: 'mini-btn',
              href: c.url,
              target: '_blank',
              rel: 'noopener noreferrer',
              text: 'Open'
            })
          ])
        ])
      );
    });
  }

  /* ---------- Workspace Scroll Spy (Top Pager + Bottom Dock) ---------- */
  function initWorkspaceSpy() {
    const topLinks = Array.from(document.querySelectorAll('.ws-pill'));
    const dockLinks = Array.from(document.querySelectorAll('.floating-dock a'));
    const sections = topLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (!sections.length) return;

    function setActive(id) {
      topLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      dockLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-28% 0px -60% 0px' });

    sections.forEach(s => io.observe(s));
  }

  /* ---------- KRunner Launcher & Konsole Shell ---------- */
  function initLauncherAndShell() {
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close');
    const modalTabs = document.querySelectorAll('.modal-tab');
    const paneJump = document.getElementById('pane-jump');
    const paneShell = document.getElementById('pane-shell');
    const krInput = document.getElementById('krunner-input');
    const krResults = document.getElementById('krunner-results');
    const shellOutput = document.getElementById('shell-output');
    const shellForm = document.getElementById('shell-form');
    const shellInput = document.getElementById('shell-input');

    if (!backdrop || !krInput || !krResults || !shellOutput || !shellForm || !shellInput) return;

    const jumpItems = [
      { title: 'Overview', sub: 'Workspace 1 — intro, system info & focus areas', kind: 'Section', run: () => go('#overview') },
      { title: 'Projects & Builds', sub: 'Workspace 2 — Auralis, Peripheral Hub & labs', kind: 'Section', run: () => go('#projects') },
      { title: 'Hardware & Rigs', sub: 'Workspace 3 — ThinkPad, H61 PC, begonia & planned rigs', kind: 'Section', run: () => go('#rigs') },
      { title: 'Skills & TKJ Roadmap', sub: 'Workspace 4 — skill snapshot & MTCNA timeline', kind: 'Section', run: () => go('#skills') },
      { title: 'Off the Keyboard & Garage', sub: 'Workspace 5 — Shogun 110 & Vario 125 dreams', kind: 'Section', run: () => go('#garage') },
      { title: 'Contact', sub: 'Workspace 6 — Telegram, Instagram & TikTok', kind: 'Section', run: () => go('#contact') },
      { title: 'Toggle light / dark mode', sub: 'Switch Plasma Daylight or Night theme', kind: 'Action', run: () => document.getElementById('theme-toggle')?.click() },
      { title: 'Cycle wallpaper tint', sub: 'Switch between Breeze, Sage & Warm wallpapers', kind: 'Action', run: () => document.getElementById('wall-toggle')?.click() },
      { title: 'Open Konsole shell', sub: 'Run quick commands (neofetch, auralis, peripheral...)', kind: 'App', run: () => switchMode('shell') }
    ];

    function go(hash) {
      close();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }

    function renderJump(query) {
      krResults.innerHTML = '';
      const q = (query || '').trim().toLowerCase();
      const filtered = q
        ? jumpItems.filter(i => `${i.title} ${i.sub} ${i.kind}`.toLowerCase().includes(q))
        : jumpItems;

      if (!filtered.length) {
        krResults.appendChild(el('div', { class: 'kr-sub', style: 'padding:12px;', text: 'No matching items.' }));
        return;
      }

      filtered.forEach((item, idx) => {
        const btn = el('button', { type: 'button', class: `kr-item${idx === 0 ? ' active' : ''}` }, [
          el('div', null, [
            el('div', { class: 'kr-title', text: item.title }),
            el('div', { class: 'kr-sub', text: item.sub })
          ]),
          el('span', { class: 'kr-kind', text: item.kind })
        ]);
        btn.addEventListener('click', () => {
          item.run();
          if (item.kind === 'Action') close();
        });
        krResults.appendChild(btn);
      });
    }

    function switchMode(mode) {
      modalTabs.forEach(t => {
        const active = t.dataset.mode === mode;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      paneJump.classList.toggle('hidden', mode !== 'jump');
      paneShell.classList.toggle('hidden', mode !== 'shell');

      if (mode === 'jump') {
        krInput.value = '';
        renderJump('');
        setTimeout(() => krInput.focus(), 10);
      } else {
        if (!shellOutput.hasChildNodes()) {
          print("Pul's Konsole — type 'help' for commands.", 'shell-dim');
        }
        setTimeout(() => shellInput.focus(), 10);
      }
    }

    function open(mode) {
      backdrop.classList.add('open');
      switchMode(mode || 'jump');
    }

    function close() {
      backdrop.classList.remove('open');
    }

    document.getElementById('open-launcher')?.addEventListener('click', () => open('jump'));
    document.getElementById('open-krunner-hero')?.addEventListener('click', () => open('jump'));
    document.getElementById('open-shell-tray')?.addEventListener('click', () => open('shell'));
    document.getElementById('open-shell-footer')?.addEventListener('click', () => open('shell'));
    document.getElementById('open-shell-dock')?.addEventListener('click', () => open('shell'));
    document.getElementById('open-shell-mobile')?.addEventListener('click', () => open('shell'));
    closeBtn?.addEventListener('click', close);

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) close();
    });

    modalTabs.forEach(tab => {
      tab.addEventListener('click', () => switchMode(tab.dataset.mode));
    });

    krInput.addEventListener('input', () => renderJump(krInput.value));
    krInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = krResults.querySelector('.kr-item');
        first?.click();
      }
    });

    window.addEventListener('keydown', e => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        backdrop.classList.contains('open') ? close() : open('jump');
      } else if (e.key === '`' && !typing) {
        e.preventDefault();
        backdrop.classList.contains('open') ? close() : open('shell');
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        close();
      }
    });

    /* Shell Logic */
    const history = [];
    let histIdx = 0;

    function print(text, cls) {
      const line = el('div', { class: cls ? `shell-line ${cls}` : 'shell-line', text });
      shellOutput.appendChild(line);
      shellOutput.scrollTop = shellOutput.scrollHeight;
    }

    const commands = {
      help: () => [
        'help        list commands',
        'whoami      short bio',
        'neofetch    system summary',
        'auralis     Hi-Res FLAC Android app notes',
        'peripheral  private USB HID tool notes',
        'devuan      begonia bare-metal note',
        'rigs        hardware list',
        'skills      skill snapshot',
        'garage      current & dream bikes',
        'contact     handles',
        'theme       toggle light/dark mode',
        'wall        cycle wallpaper tint',
        'clear       clear output',
        'exit        close shell'
      ].join('\n'),

      whoami: () =>
        `${DATA.profile.name} — ${DATA.profile.major} at ${DATA.profile.school}.\n${DATA.profile.location}. Daily drove Arch Linux for 2.5 yrs; building Auralis, Peripheral Hub (private), H61 PCs, and aiming for MTCNA in Grade 12.`,

      neofetch: () => [
        '      /\\        pul@thinkpad-t14',
        '     /  \\       ----------------',
        '    /\\   \\      Host   : Lenovo ThinkPad T14 Gen 1 (Intel)',
        '   /      \\     OS     : Windows 10 Pro (Arch user for 2.5 yrs)',
        '  /   ,,   \\    Audio  : FiiO JA11 · Auralis v1.3.0',
        ' /   |  |  -\\   Mouse  : Sades Ryunix Zero MX0 (Peripheral Hub)',
        "/_-''    ''-_\\  Lab    : Devuan 5 (begonia) · H61 PC build"
      ].join('\n'),

      auralis: () =>
        'Auralis v1.3.0 — Public on GitHub (Android 13–15, 10.74 MB universal APK).\nEngine: Rust + C++17 + Jetpack Compose.\nDirect UAC1/UAC2 USB DAC bypass, hardware DAC volume (1/256 dB + JA11 HID 0–60), 44.1–384 kHz bit-perfect mode, 5-band PEQ, pure OLED UI.',

      peripheral: () =>
        'Peripheral Hub — Private cross-platform USB HID project (Windows / Linux / Android).\nDevices: Sades Ryunix Zero MX0 (6 DPI stages, 125–1000 Hz, 5-btn remap) & FiiO JA11 (5-band PEQ, Flash Save, CRC-8/MAXIM preamp, offline JSON vault).\nLinux: ~1.2 MB static-PIE musl binary + ~522 KB CLI. Android: ~165 KB APK, 0 GPS/internet perms.',

      devuan: () =>
        'Redmi Note 8 Pro (begonia / Helio G90T): native Devuan Linux 5 (Daedalus) boot.\nZero VM, zero PRoot, zero VNC/RDP — direct framebuffer TTY.',

      garage: () =>
        DATA.garage.map(g => `[${g.kind.padEnd(7)}] ${g.name} — ${g.note}`).join('\n'),

      rigs: () =>
        DATA.rigs.map(r => `[${r.badge.padEnd(7)}] ${r.name} — ${r.subtitle}`).join('\n'),

      skills: () =>
        DATA.skills.map(s => `${String(s.level).padStart(3)}%  ${s.name}`).join('\n'),

      contact: () =>
        DATA.contacts.map(c => `${c.label.padEnd(10)} ${c.handle}  (${c.url})`).join('\n'),

      theme: () => {
        document.getElementById('theme-toggle')?.click();
        return `Switched to ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'} mode.`;
      },

      wall: () => {
        document.getElementById('wall-toggle')?.click();
        return `Wallpaper tint: ${document.documentElement.getAttribute('data-wall') || 'breeze'}.`;
      },

      clear: () => {
        shellOutput.innerHTML = '';
        return null;
      },

      exit: () => {
        close();
        return null;
      }
    };

    shellForm.addEventListener('submit', e => {
      e.preventDefault();
      const raw = shellInput.value.trim();
      shellInput.value = '';
      if (!raw) return;

      history.push(raw);
      histIdx = history.length;

      print(`pul@thinkpad:~$ ${raw}`, 'shell-prompt-echo');
      const cmd = raw.split(/\s+/)[0].toLowerCase();

      if (commands[cmd]) {
        const res = commands[cmd]();
        if (res !== null) print(res);
      } else {
        print(`bash: ${cmd}: command not found (try 'help')`, 'shell-err');
      }
    });

    shellInput.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' && histIdx > 0) {
        histIdx--;
        shellInput.value = history[histIdx];
      } else if (e.key === 'ArrowDown') {
        histIdx = Math.min(history.length, histIdx + 1);
        shellInput.value = history[histIdx] || '';
      }
    });
  }
})();
