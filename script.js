const $ = (id) => document.getElementById(id);
const htmlCode = $('htmlCode');
const cssCode = $('cssCode');
const jsCode = $('jsCode');
const preview = $('preview');
const shareModal = $('shareModal');

const starter = {
  title: 'Untitled Project',
  html: `<section class="hero">
  <span class="badge">NoorCodePad</span>
  <h1>Build and share front-end code.</h1>
  <p>Write HTML, CSS, and JavaScript. The output updates live.</p>
  <button id="demoBtn">Click me</button>
</section>`,
  css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: Inter, system-ui, sans-serif;
  color: white;
  background: radial-gradient(circle at top left, #14b8a6, transparent 35%), #0f172a;
}
.hero {
  width: min(720px, 92vw);
  padding: 52px;
  border-radius: 28px;
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.18);
  box-shadow: 0 30px 80px rgba(0,0,0,.35);
}
.badge {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 999px;
  background: #5eead4;
  color: #042f2e;
  font-weight: 900;
}
h1 { font-size: clamp(38px, 7vw, 72px); line-height: .92; margin: 22px 0; }
p { color: #cbd5e1; font-size: 18px; }
button {
  border: 0;
  padding: 14px 18px;
  border-radius: 12px;
  background: white;
  color: #111827;
  font-weight: 900;
  cursor: pointer;
}`,
  js: `document.getElementById('demoBtn')?.addEventListener('click', () => {
  alert('NoorCodePad is running!');
});`
};

function getState() {
  return {
    title: $('penTitle').value,
    html: htmlCode.value,
    css: cssCode.value,
    js: jsCode.value
  };
}

function applyState(state = {}) {
  $('penTitle').value = state.title || starter.title;
  htmlCode.value = state.html ?? starter.html;
  cssCode.value = state.css ?? starter.css;
  jsCode.value = state.js ?? starter.js;
}

function buildDocument() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
*{box-sizing:border-box}
${cssCode.value}
</style>
</head>
<body>
${htmlCode.value}
<script>
try {
${jsCode.value}
} catch (error) {
  document.body.insertAdjacentHTML('beforeend', '<pre style="position:fixed;left:12px;right:12px;bottom:12px;background:#fee2e2;color:#7f1d1d;padding:12px;border-radius:10px;white-space:pre-wrap;z-index:99999">' + error.message + '</pre>');
}
<\/script>
</body>
</html>`;
}

function saveState() {
  localStorage.setItem('noor-codepad-state', JSON.stringify(getState()));
}

function run() {
  preview.srcdoc = buildDocument();
  saveState();
}

function debounce(fn, wait = 450) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}

function base64UrlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - str.length % 4) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function createShareUrl() {
  saveState();
  const encoded = base64UrlEncode(JSON.stringify(getState()));
  return `${location.origin}${location.pathname}#code=${encoded}`;
}

function loadSharedStateFromUrl() {
  const match = location.hash.match(/[#&]code=([^&]+)/);
  if (!match) return null;
  try { return JSON.parse(base64UrlDecode(match[1])); }
  catch (error) { console.warn('Invalid shared link', error); return null; }
}

function loadInitialState() {
  const shared = loadSharedStateFromUrl();
  if (shared) {
    applyState(shared);
    localStorage.setItem('noor-codepad-state', JSON.stringify(shared));
    history.replaceState(null, '', location.pathname + location.search);
    toast('Shared code loaded');
    return;
  }
  const saved = JSON.parse(localStorage.getItem('noor-codepad-state') || '{}');
  applyState(Object.keys(saved).length ? saved : starter);
}

function toast(message) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 1700);
}

function openShareModal() {
  $('shareUrl').value = createShareUrl();
  shareModal.classList.add('open');
  shareModal.setAttribute('aria-hidden', 'false');
  $('shareUrl').focus();
  $('shareUrl').select();
}

function setMobileTab(targetId) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.target === targetId));
  document.querySelectorAll('.panel,.preview-panel').forEach(panel => panel.classList.toggle('active-mobile', panel.id === targetId));
}

const autoRun = debounce(() => { if ($('autoRun').checked) run(); }, 450);
[htmlCode, cssCode, jsCode].forEach(el => {
  el.addEventListener('input', autoRun);
  el.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.value = el.value.slice(0, start) + '  ' + el.value.slice(end);
      el.selectionStart = el.selectionEnd = start + 2;
      autoRun();
    }
  });
});

$('penTitle').addEventListener('input', saveState);
$('runBtn').addEventListener('click', run);
$('clearBtn').addEventListener('click', () => {
  if (confirm('Clear all code?')) {
    applyState({ title: 'Untitled Project', html: '', css: '', js: '' });
    run();
  }
});
$('openBtn').addEventListener('click', () => {
  const win = open();
  win.document.open();
  win.document.write(buildDocument());
  win.document.close();
});
$('shareBtn').addEventListener('click', openShareModal);
$('closeShare').addEventListener('click', () => { shareModal.classList.remove('open'); shareModal.setAttribute('aria-hidden', 'true'); });
$('copyShareBtn').addEventListener('click', async () => { await navigator.clipboard.writeText($('shareUrl').value); toast('Share link copied'); });
$('openShareBtn').addEventListener('click', () => open($('shareUrl').value, '_blank'));
shareModal.addEventListener('click', (event) => { if (event.target === shareModal) $('closeShare').click(); });
document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  await navigator.clipboard.writeText($(btn.dataset.copy).value);
  btn.textContent = 'Copied';
  setTimeout(() => btn.textContent = 'Copy', 900);
}));
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => setMobileTab(tab.dataset.target)));

loadInitialState();
setMobileTab('html-panel');
run();
