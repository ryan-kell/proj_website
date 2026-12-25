const terminal = document.getElementById('terminal');
const output = document.getElementById('output');
const input = document.getElementById('input');
const promptEl = document.getElementById('prompt');
const titleEl = document.getElementById('title');
const siteEl = document.getElementById('site');

const THEMES = ['green', 'amber', 'dracula', 'light'];
const history = [];
let historyIndex = 0;
let cwd = []; // path segments relative to ~

// ---------- helpers ----------

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

function linkify(text) {
  return escapeHtml(text)
    .replace(/https?:\/\/[^\s<]+/g, (url) => `<a href="${url}" target="_blank" rel="noopener">${url}</a>`)
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, (email) => `<a href="mailto:${email}">${email}</a>`);
}

function print(html = '', className = '') {
  const line = document.createElement('div');
  if (className) line.className = className;
  line.innerHTML = html;
  output.appendChild(line);
}

function printText(text, className) {
  print(linkify(text), className);
}

function cmdLink(cmd, label = cmd) {
  return `<a href="#" data-cmd="${escapeHtml(cmd)}">${escapeHtml(label)}</a>`;
}

// Visitors are logged in as a guest, looking around the owner's home directory,
// so the path is shown in full rather than as ~.
function cwdString() {
  return `/home/${SITE.user}` + cwd.map((s) => '/' + s).join('');
}

function promptHtml() {
  return `<span class="user">${SITE.visitor}@${SITE.host}</span>:<span class="path">${escapeHtml(cwdString())}</span>$ `;
}

function renderPrompt() {
  promptEl.innerHTML = promptHtml();
  titleEl.textContent = `${SITE.visitor}@${SITE.host}: ${cwdString()}`;
}

function scrollToBottom() {
  terminal.scrollTop = terminal.scrollHeight;
}

// ---------- virtual filesystem ----------

function resolve(path = '') {
  const segs = path.startsWith('~') || path.startsWith('/') ? [] : [...cwd];
  for (const part of path.replace(/^~/, '').split('/')) {
    if (part === '' || part === '.') continue;
    if (part === '..') segs.pop();
    else segs.push(part);
  }
  return segs;
}

function getNode(segs) {
  let node = SITE.files;
  for (const seg of segs) {
    // Only names the site defined count: inherited ones like `constructor` or `__proto__` are not files.
    if (typeof node !== 'object' || !Object.hasOwn(node, seg)) return undefined;
    node = node[seg];
  }
  return node;
}

const isDir = (node) => typeof node === 'object';

function sortedEntries(dir) {
  return Object.keys(dir).sort((a, b) => isDir(dir[b]) - isDir(dir[a]) || a.localeCompare(b));
}

function entryHtml(name, node, base) {
  const path = base ? `${base}/${name}` : name;
  return isDir(node)
    ? `<span class="dir">${cmdLink('cd ' + path, name + '/')}</span>`
    : cmdLink('cat ' + path, name);
}

// ---------- commands ----------

const commands = {
  help: {
    desc: 'show this help',
    run() {
      const rows = Object.entries(commands)
        .filter(([, c]) => !c.hidden)
        .map(([name, c]) => `<span>${cmdLink(name)}</span><span class="muted">${c.desc}</span>`)
        .join('');
      print(`<div class="cmd-table">${rows}</div>`);
      print('<span class="muted">Tab autocompletes, ↑/↓ browse history, Ctrl+L clears. Click anything underlined.</span>');
    },
  },

  ls: {
    desc: 'list directory contents',
    run(args) {
      const target = args.find((a) => !a.startsWith('-'));
      const node = getNode(resolve(target));
      if (node === undefined) return printText(`ls: cannot access '${target}': No such file or directory`, 'error');
      if (!isDir(node)) return printText(target);
      const base = target ? target.replace(/\/$/, '') : '';
      print(`<div class="ls">${sortedEntries(node).map((n) => `<span>${entryHtml(n, node[n], base)}</span>`).join('')}</div>`);
    },
  },

  cd: {
    desc: 'change directory',
    run([target = '~']) {
      const segs = resolve(target);
      const node = getNode(segs);
      if (node === undefined) return printText(`cd: ${target}: No such file or directory`, 'error');
      if (!isDir(node)) return printText(`cd: ${target}: Not a directory`, 'error');
      cwd = segs;
    },
  },

  cat: {
    desc: 'print file contents',
    run(args) {
      if (!args.length) return printText('cat: missing file operand', 'error');
      for (const target of args) {
        const node = getNode(resolve(target));
        if (node === undefined) printText(`cat: ${target}: No such file or directory`, 'error');
        else if (isDir(node)) printText(`cat: ${target}: Is a directory`, 'error');
        else printText(node);
      }
    },
  },

  tree: {
    desc: 'show directory tree',
    run() {
      const lines = ['<span class="dir">~</span>'];
      const walk = (dir, prefix, base) => {
        const names = sortedEntries(dir);
        names.forEach((name, i) => {
          const last = i === names.length - 1;
          lines.push(`<span class="muted">${prefix}${last ? '└── ' : '├── '}</span>${entryHtml(name, dir[name], base)}`);
          if (isDir(dir[name])) walk(dir[name], prefix + (last ? '    ' : '│   '), base ? `${base}/${name}` : `~/${name}`);
        });
      };
      walk(SITE.files, '', '~');
      print(lines.join('\n'));
    },
  },

  pwd: {
    desc: 'print working directory',
    run() { printText(cwdString()); },
  },

  whoami: {
    desc: 'who am I logged in as?',
    run() {
      printText(SITE.visitor);
      print(`<span class="muted">You're a guest in ${escapeHtml(SITE.name)}'s home directory (${escapeHtml(SITE.title)}). Try ${cmdLink('cat about.txt')}.</span>`);
    },
  },

  neofetch: {
    desc: 'system info',
    run() {
      const info = [
        `<span class="accent">${SITE.user}@${SITE.host}</span>`,
        '-'.repeat(SITE.user.length + SITE.host.length + 1),
        `<span class="accent">Name</span>: ${escapeHtml(SITE.name)}`,
        `<span class="accent">Role</span>: ${escapeHtml(SITE.title)}`,
        `<span class="accent">Shell</span>: websh 1.0`,
        `<span class="accent">Uptime</span>: ${Math.floor(performance.now() / 1000)}s`,
      ];
      print(`<div class="neofetch"><div class="neofetch-art accent">${escapeHtml(SITE.art)}</div><div>${info.join('\n')}</div></div>`);
    },
  },

  theme: {
    desc: `change colors (${THEMES.join(', ')})`,
    run([name]) {
      if (!name) {
        return print('Available themes: ' + THEMES.map((t) => cmdLink('theme ' + t, t)).join(' '));
      }
      if (!THEMES.includes(name)) return printText(`theme: unknown theme '${name}'`, 'error');
      setTheme(name);
      try { localStorage.setItem('theme', name); } catch {}
    },
  },

  site: {
    desc: 'open the website channel',
    run() { switchChannel('site'); },
  },

  projects: {
    hidden: true,
    run() {
      switchChannel('site');
      scrollSiteTo('projects');
    },
  },

  sound: {
    desc: `sound mode (${Sound.MODES.join(', ')})`,
    run([mode]) {
      if (!mode) {
        printText(`Sound is set to ${Sound.getMode()}.`);
        return print('Options: ' + Sound.MODES.map((m) => cmdLink('sound ' + m, m)).join(' '));
      }
      if (!Sound.setMode(mode)) printText(`sound: unknown mode '${mode}'`, 'error');
    },
  },

  echo: {
    desc: 'print text',
    run(args) { printText(args.join(' ')); },
  },

  date: {
    desc: 'print the date',
    run() { printText(new Date().toString()); },
  },

  history: {
    desc: 'show command history',
    run() { printText(history.map((c, i) => `${String(i + 1).padStart(4)}  ${c}`).join('\n')); },
  },

  clear: {
    desc: 'clear the screen',
    run() { output.innerHTML = ''; },
  },

  sudo: {
    hidden: true,
    run() { printText(`${SITE.visitor} is not in the sudoers file. This incident will be reported.`, 'error'); },
  },

  exit: {
    hidden: true,
    run() { printText('There is no escape. Try `help` instead.', 'muted'); },
  },
};

// ---------- input handling ----------

function runCommand(line) {
  print(promptHtml() + escapeHtml(line));
  const trimmed = line.trim();
  if (trimmed) {
    history.push(trimmed);
    const [name, ...args] = trimmed.split(/\s+/);
    const cmd = Object.hasOwn(commands, name) ? commands[name] : undefined;
    if (!cmd) printText(`${name}: command not found. Type 'help' for a list of commands.`, 'error');
    else {
      // A failing command prints an error instead of leaving the terminal stuck mid-line.
      try {
        cmd.run(args);
      } catch (err) {
        printText(`${name}: ${err.message}`, 'error');
        console.error(err);
      }
    }
  }
  historyIndex = history.length;
  renderPrompt();
  scrollToBottom();
}

function commonPrefix(words) {
  return words.reduce((a, b) => {
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    return a.slice(0, i);
  });
}

function complete() {
  const value = input.value;
  const parts = value.split(/\s+/);
  const last = parts[parts.length - 1];
  let candidates;
  let prefix;

  if (parts.length === 1) {
    prefix = '';
    candidates = Object.keys(commands).filter((c) => !commands[c].hidden && c.startsWith(last)).map((c) => c + ' ');
  } else {
    const slash = last.lastIndexOf('/');
    prefix = last.slice(0, slash + 1);
    const base = last.slice(slash + 1);
    const dir = getNode(resolve(prefix));
    if (!isDir(dir)) return;
    candidates = Object.keys(dir).filter((n) => n.startsWith(base)).map((n) => n + (isDir(dir[n]) ? '/' : ' '));
  }

  if (!candidates.length) return;
  const head = value.slice(0, value.length - last.length) + prefix;
  if (candidates.length === 1) {
    input.value = head + candidates[0];
  } else {
    print(promptHtml() + escapeHtml(value));
    printText(candidates.map((c) => c.trim()).join('  '), 'muted');
    input.value = head + commonPrefix(candidates);
    scrollToBottom();
  }
}

const isTypingKey = (e) => e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace';

// A held key auto-repeats in the input, but a real switch only clicks once.
input.addEventListener('keyup', (e) => {
  if (isTypingKey(e)) Sound.release();
});

input.addEventListener('keydown', (e) => {
  if (isTypingKey(e) && !e.repeat) Sound.click(e.key === ' ' || e.key === 'Enter' || e.key === 'Backspace');

  if (e.key === 'Enter') {
    runCommand(input.value);
    input.value = '';
  } else if (e.key === 'Tab') {
    e.preventDefault();
    complete();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex > 0) input.value = history[--historyIndex];
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    historyIndex = Math.min(historyIndex + 1, history.length);
    input.value = history[historyIndex] ?? '';
  } else if (e.key === 'l' && e.ctrlKey) {
    e.preventDefault();
    output.innerHTML = '';
  } else if (e.key === 'c' && e.ctrlKey && !window.getSelection().toString()) {
    print(promptHtml() + escapeHtml(input.value) + '^C');
    input.value = '';
    scrollToBottom();
  }
});

output.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-cmd]');
  if (!link) return;
  e.preventDefault();
  runCommand(link.dataset.cmd);
  input.focus();
});

// Focus the input when clicking the terminal, but don't steal text selections.
terminal.addEventListener('mouseup', () => {
  if (!window.getSelection().toString()) input.focus();
});

// ---------- channels ----------

// Each channel is a .window[data-channel] in index.html; the intro menu picks one.
const windows = [...document.querySelectorAll('.window[data-channel]')];
const CHANNEL_TITLES = { terminal: 'Terminal', site: 'Home' };

function showChannel(name) {
  for (const w of windows) w.hidden = w.dataset.channel !== name;
  document.title = `${SITE.name} — ${CHANNEL_TITLES[name]}`;
  if (name === 'terminal') input.focus();
  else siteEl.focus({ preventScroll: true });
  return windows.find((w) => w.dataset.channel === name);
}

function switchChannel(name) {
  closePhotos();
  Sound.blip(1000);
  const win = showChannel(name);
  win.classList.add('tune-in');
  win.addEventListener('animationend', () => win.classList.remove('tune-in'), { once: true });
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-goto]');
  if (button) switchChannel(button.dataset.goto);
});

// ---------- website channel ----------

// The whole page is built from SITE in content.js, the same data the terminal uses.
const SECTIONS = [
  ['about', 'about'],
  ['skills', 'skills'],
  ['projects', 'projects'],
  ['experience', 'experience'],
  ['contact', 'contact'],
];

const extLink = (url, label, cls = '') =>
  `<a class="${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;

function sectionHead(i, id, title) {
  return `<header class="section-head">
      <span class="section-num">0${i + 1}</span>
      <h2><span class="accent">~/</span>${escapeHtml(title)}</h2>
      <span class="section-rule"></span>
    </header>`;
}

function heroCardHtml() {
  const str = (v) => `<span class="tok-str">"${escapeHtml(v)}"</span>`;
  const rows = [
    ['name', str(SITE.name)],
    ['role', str(SITE.title)],
    ['stack', `[${SITE.stack.map(str).join(', ')}]`],
    ['current_album', str(SITE.currentAlbum)],
  ];
  const body = rows
    .map(([k, v], i) => `  <span class="tok-key">"${k}"</span>: ${v}${i < rows.length - 1 ? ',' : ''}`)
    .join('\n');
  return `<div class="hero-card" aria-hidden="true">
      <div class="hero-card-bar"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span><span>whoami.json</span></div>
      <pre><span class="muted">$</span> cat whoami.json\n{\n${body}\n}\n<span class="muted">$</span> <span class="cursor"></span></pre>
    </div>`;
}

// Photos live in photos/, each with a small `-thumb` copy: car.jpg and car-thumb.jpg.
function photoThumbsHtml(photos = []) {
  if (!photos.length) return '';
  return `<div class="photo-thumbs">${photos.map((p) => `
      <button type="button" class="photo-thumb" data-photo="${escapeHtml(p.file)}" aria-label="Open photo: ${escapeHtml(p.alt)}">
        <img src="photos/${escapeHtml(p.file.replace(/(\.\w+)$/, '-thumb$1'))}" alt="" loading="lazy">
        <span class="mono">${escapeHtml(p.file)}</span>
      </button>`).join('')}
    </div>`;
}

function renderSite() {
  const s = SITE;
  const links = Object.entries(s.links ?? {});
  const bio = s.about.split(/\n\s*\n/).map((p) => `<p>${linkify(p.replace(/\n/g, ' '))}</p>`).join('');

  const nav = `<nav class="site-nav">
      <a class="brand" href="#" data-scroll="top"><span class="accent">${escapeHtml(s.user)}</span>@${escapeHtml(s.host)}<span class="muted">:~$</span></a>
      <div class="nav-links">${SECTIONS.map(([id, label]) => `<a href="#" data-scroll="${id}">${label}</a>`).join('')}</div>
    </nav>`;

  const hero = `<section class="hero" id="site-top">
      <div class="hero-text">
        ${s.status ? `<span class="badge"><span class="pulse"></span>${escapeHtml(s.status)}</span>` : ''}
        <p class="hero-hello mono"><span class="accent">&gt;</span> hello, world. It's</p>
        <h1>${escapeHtml(s.name)}<span class="accent">.</span></h1>
        <p class="hero-role mono">${escapeHtml(s.title)}</p>
        <p class="hero-tagline">${escapeHtml(s.tagline)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#" data-scroll="projects">view my work</a>
          <a class="btn" href="mailto:${escapeHtml(s.email)}">get in touch</a>
          ${s.resume ? extLink(s.resume, 'résumé ↗', 'btn') : ''}
        </div>
        <div class="hero-links">${links.map(([label, url]) => extLink(url, label + ' ↗')).join('')}</div>
      </div>
      ${heroCardHtml()}
    </section>`;

  const about = `<section class="section" id="site-about">
      ${sectionHead(0, 'about', 'about')}
      <div class="about-grid">
        <div class="about-bio">${bio}</div>
        <dl class="facts">${Object.entries(s.facts ?? {})
          .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}</dl>
      </div>
    </section>`;

  const skills = `<section class="section" id="site-skills">
      ${sectionHead(1, 'skills', 'skills')}
      <div class="skill-grid">${Object.entries(s.skills).map(([group, items]) => `
        <div class="card skill-group">
          <h3 class="mono">${escapeHtml(group)}</h3>
          <ul class="chips">${items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </section>`;

  const projects = `<section class="section" id="site-projects">
      ${sectionHead(2, 'projects', 'projects')}
      <div class="project-grid">${s.projects.map((p, i) => `
        <article class="card project">
          <div class="project-top">
            <span class="project-index mono">${String(i + 1).padStart(2, '0')}</span>
            <span class="project-links">
              ${p.source ? extLink(p.source, 'source ↗') : ''}
              ${p.live ? extLink(p.live, 'live ↗') : ''}
            </span>
          </div>
          <h3>${escapeHtml(p.name)}</h3>
          <p>${linkify(p.description)}</p>
          <ul class="tags">${(p.tags ?? []).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
        </article>`).join('')}
      </div>
    </section>`;

  const experience = `<section class="section" id="site-experience">
      ${sectionHead(3, 'experience', 'experience')}
      <ol class="timeline">${s.experience.map((job) => `
        <li>
          <span class="timeline-period mono">${escapeHtml(job.period)}</span>
          <h3>${escapeHtml(job.role)} <span class="accent">@ ${escapeHtml(job.org)}</span></h3>
          <p>${linkify(job.summary)}</p>
          ${photoThumbsHtml(job.photos)}
        </li>`).join('')}
      </ol>
    </section>`;

  const contact = `<section class="section contact" id="site-contact">
      ${sectionHead(4, 'contact', 'contact')}
      <div class="card contact-card">
        <p class="mono muted contact-cmd">$ sudo apt install excellent-employee<br><span class="accent">excellent-employee is already the newest version (${escapeHtml(s.user)}).</span></p>
        <h3>You're in luck.</h3>
        <p>I am currently looking for work. Feel free to contact me in the following ways:</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a>
          ${links.map(([label, url]) => extLink(url, label + ' ↗', 'btn')).join('')}
        </div>
      </div>
    </section>`;

  const footer = `<footer class="site-footer mono">
      <span>© ${new Date().getFullYear()} ${escapeHtml(s.name)}</span>
      <span>built with plain html/css/js · <button class="link-btn" type="button" data-goto="terminal">open the terminal ▶</button></span>
    </footer>`;

  siteEl.innerHTML = nav + `<div class="site-inner">${hero}${about}${skills}${projects}${experience}${contact}</div>` + footer;
  document.getElementById('site-title').textContent = `${s.user}@${s.host}: ~/www/index.html`;

  // Smooth in-page navigation without touching the URL hash.
  siteEl.addEventListener('click', (e) => {
    const link = e.target.closest('[data-scroll]');
    if (!link) return;
    e.preventDefault();
    scrollSiteTo(link.dataset.scroll);
  });

  // Highlight the nav link of the section on screen, and fade sections in as they appear.
  const navLinks = [...siteEl.querySelectorAll('.nav-links [data-scroll]')];
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id.replace('site-', '');
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.scroll === id));
    }
  }, { root: siteEl, rootMargin: '-45% 0px -50% 0px' });
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      }
    }
  }, { root: siteEl, threshold: 0.12 });
  siteEl.querySelectorAll('.section').forEach((sec) => { spy.observe(sec); reveal.observe(sec); });
}

function scrollSiteTo(id) {
  const target = id === 'top' ? null : document.getElementById('site-' + id);
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  siteEl.scrollTo({ top: target ? target.offsetTop - 64 : 0, behavior: smooth ? 'smooth' : 'auto' });
}

// ---------- photo windows ----------

const photoWindows = new Map(); // file name → { el, opener }
let topPhotoZ = 20; // stays below the CRT intro (100) and scanlines (200)

function closePhoto(file) {
  const win = photoWindows.get(file);
  if (!win) return;
  photoWindows.delete(file);
  win.el.remove();
  win.opener.focus({ preventScroll: true });
}

function closePhotos() {
  for (const file of [...photoWindows.keys()]) closePhoto(file);
}

// Keep the title bar reachable: never above the screen, always partly on it.
function movePhoto(el, left, top) {
  const grip = 100;
  el.style.left = `${Math.min(Math.max(left, grip - el.offsetWidth), innerWidth - grip)}px`;
  el.style.top = `${Math.min(Math.max(top, 0), innerHeight - 40)}px`;
}

function openPhoto(photo, opener) {
  const existing = photoWindows.get(photo.file);
  if (existing) {
    existing.el.classList.remove('rolled');
    existing.el.style.zIndex = ++topPhotoZ;
    existing.el.focus();
    return;
  }

  const el = document.createElement('div');
  el.className = 'photo-window';
  el.tabIndex = -1;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', photo.alt);
  el.innerHTML = `<div class="titlebar">
      <button type="button" class="dot red" data-act="close" aria-label="Close" title="Close"></button>
      <button type="button" class="dot yellow" data-act="roll" aria-label="Minimize" title="Minimize"></button>
      <button type="button" class="dot green" data-act="max" aria-label="Maximize" title="Maximize"></button>
      <span class="titlebar-text">~/photos/${escapeHtml(photo.file)}</span>
    </div>
    <img src="photos/${escapeHtml(photo.file)}" alt="${escapeHtml(photo.alt)}" width="${Number(photo.width)}" height="${Number(photo.height)}" draggable="false">`;

  // Fit the photo's shape on screen, stepping each new window down and right.
  const width = Math.min(innerWidth * 0.9, 760, innerHeight * 0.75 * (photo.width / photo.height));
  const height = width * (photo.height / photo.width) + 40;
  const step = photoWindows.size * 32;
  el.style.width = `${width}px`;
  el.style.zIndex = ++topPhotoZ;
  document.body.append(el);
  movePhoto(el, (innerWidth - width) / 2 + step, (innerHeight - height) / 2 + step);
  photoWindows.set(photo.file, { el, opener });
  el.focus();

  el.addEventListener('pointerdown', () => { el.style.zIndex = ++topPhotoZ; });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePhoto(photo.file); });
  el.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') closePhoto(photo.file);
    else if (act === 'roll') { el.classList.remove('max'); el.classList.toggle('rolled'); }
    else if (act === 'max') { el.classList.remove('rolled'); el.classList.toggle('max'); }
  });

  // Drag by the title bar, with mouse or touch.
  const bar = el.querySelector('.titlebar');
  let grab = null;
  bar.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('[data-act]') || el.classList.contains('max')) return;
    grab = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop };
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove', (e) => {
    if (grab) movePhoto(el, e.clientX - grab.x, e.clientY - grab.y);
  });
  bar.addEventListener('lostpointercapture', () => { grab = null; });
}

siteEl.addEventListener('click', (e) => {
  const thumb = e.target.closest('[data-photo]');
  if (!thumb) return;
  const photo = SITE.experience.flatMap((job) => job.photos ?? []).find((p) => p.file === thumb.dataset.photo);
  if (photo) openPhoto(photo, thumb);
});

window.addEventListener('resize', () => {
  for (const { el } of photoWindows.values()) movePhoto(el, parseFloat(el.style.left), parseFloat(el.style.top));
});

// ---------- boot ----------

function setTheme(name) {
  if (name === 'green') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = name;
}

try {
  const saved = localStorage.getItem('theme');
  if (THEMES.includes(saved)) setTheme(saved);
} catch {}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Phases: off → warming → menu → switching. Each step adds a class to #crt-intro
// that drives the CSS animations. The menu choice decides which channel tunes in.
function playIntro() {
  const intro = document.getElementById('crt-intro');
  const osdInput = document.getElementById('osd-input');
  const osdMenu = intro.querySelector('.osd-menu');
  const options = [...osdMenu.querySelectorAll('[data-channel]')];
  const canvas = document.getElementById('crt-noise');
  const ctx = canvas.getContext('2d');
  const beamCtx = document.getElementById('crt-beam-noise').getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  let frame;
  let phase = 'off';
  let selected = 0;
  let channel = 'site';

  const drawNoise = () => {
    const px = image.data;
    for (let i = 0; i < px.length; i += 4) {
      px[i] = px[i + 1] = px[i + 2] = Math.random() * 255;
      px[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    beamCtx.putImageData(image, 0, 0);
    frame = requestAnimationFrame(drawNoise);
  };

  const select = (i) => {
    selected = (i + options.length) % options.length;
    options.forEach((option, j) => {
      option.classList.toggle('selected', j === selected);
      option.setAttribute('aria-checked', j === selected);
    });
  };

  const finish = () => {
    if (!intro.isConnected) return;
    cancelAnimationFrame(frame);
    intro.remove();
    window.removeEventListener('keydown', onKey, true);
    showChannel(channel).classList.remove('tune-in');
  };

  const powerOn = async () => {
    phase = 'warming';
    intro.classList.add('on');
    Sound.powerOn();
    drawNoise();
  };

  const confirm = async () => {
    phase = 'switching';
    channel = options[selected].dataset.channel;
    Sound.blip(1400);
    intro.classList.add('chosen');

    await wait(500);
    if (!intro.isConnected) return;
    intro.classList.add('confirmed');
    osdInput.textContent = `INPUT ${selected + 2}`;
    Sound.blip(1000);

    await wait(1000);
    if (!intro.isConnected) return;
    intro.classList.add('switching');

    await wait(600);
    if (!intro.isConnected) return;
    intro.classList.add('tuned');
    showChannel(channel).classList.add('tune-in');

    await wait(800);
    finish();
  };

  // While the intro is up, it owns the keyboard so nothing is typed into the terminal.
  const onKey = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    const ok = e.key === 'Enter' || e.key === ' ';
    if (e.key === 'Escape') finish();
    else if (phase === 'off' && ok) powerOn();
    else if (phase === 'menu') {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { select(selected - 1); Sound.blip(900); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { select(selected + 1); Sound.blip(900); }
      else if (ok) confirm();
    }
  };

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();

  select(0);
  osdMenu.addEventListener('animationend', (e) => {
    if (e.animationName === 'osd-in' && phase === 'warming') {
      phase = 'menu';
      intro.classList.add('menu');
    }
  });
  intro.addEventListener('click', (e) => {
    const option = e.target.closest('[data-channel]');
    if (e.target.closest('#intro-skip')) finish();
    else if (phase === 'off') powerOn();
    else if (phase === 'menu' && option) {
      select(options.indexOf(option));
      confirm();
    }
  });
  window.addEventListener('keydown', onKey, true);
}

renderSite();
playIntro();
renderPrompt();
print(`Welcome to <span class="accent">${escapeHtml(SITE.name)}</span>'s corner of the internet.`);
print(`Type ${cmdLink('help')} to see available commands, or try ${cmdLink('ls')}, ${cmdLink('cat about.txt')}, ${cmdLink('neofetch')}.\n`);
