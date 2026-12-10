/* =========================================================================
   app.js — estado, canvas, paleta, camadas, seleção, arraste e histórico
   ========================================================================= */

const KEY = 'wf-studio-v3';
const OLD_KEY = 'wf-studio-v2';
const DEVICES = {
  desktop: { w: 1280, h: 1200, label: 'Desktop' },
  tablet: { w: 820, h: 1180, label: 'Tablet' },
  mobile: { w: 390, h: 844, label: 'Mobile' }
};

const ICONS = {
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  magnet: '<path d="M6 4v7a6 6 0 0 0 12 0V4"/><path d="M6 9h4"/><path d="M14 9h4"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>',
  front: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>',
  back: '<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M20 8v12H8"/>',
  eye: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18"/><path d="M10.6 6.2A11 11 0 0 1 12 6c7 0 11 6 11 6a19 19 0 0 1-3.2 3.9"/><path d="M6.2 6.4A19 19 0 0 0 1 12s4 6 11 6a10 10 0 0 0 4-.8"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>'
};

const ico = (n) => `<svg class="svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;

/* ---------- DOM ---------- */
const $ = (s) => document.querySelector(s);
const artboard = $('#artboard');
const wrap = $('#artboardWrap');
const selLayer = $('#selLayer');
const palette = $('#palette');
const layersEl = $('#layers');
const inspector = $('#inspector');
const stageScroll = $('#stageScroll');

/* ---------- estado ---------- */
const state = {
  name: 'Sem título',
  doc: { w: 1280, h: 1200, bg: '#ffffff' },
  device: 'desktop',
  elements: [],
  selectedId: null,
  zoom: 0.8,
  autoZoom: true,
  grid: 8,
  showGrid: true,
  snap: true,
  past: [],
  future: []
};

function demoProject() {
  const make = (type, patch) => ({ ...baseEl(type), ...patch });
  return {
    name: 'Landing page — exemplo',
    doc: { w: 1280, h: 1200, bg: '#ffffff' },
    elements: [
      make('navbar', { x: 80, y: 32, w: 1120, h: 72 }),
      make('hero', { x: 80, y: 136, w: 1120, h: 420 }),
      make('heading', { x: 80, y: 592, w: 560, h: 56, fontSize: 32, text: 'Recursos principais' }),
      make('text', { x: 80, y: 652, w: 620, h: 56 }),
      make('cardgrid', { x: 80, y: 728, w: 1120, h: 300 }),
      make('footer', { x: 0, y: 1058, w: 1280, h: 142, radius: 0 })
    ]
  };
}

/* ---------- utilidades ---------- */
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.hidden = true; }, 2400);
}

const getEl = (id) => state.elements.find((e) => e.id === id) || null;
const selected = () => getEl(state.selectedId);

function normalize(el) {
  if (!el || !TYPES[el.type]) return null;
  const base = baseEl(el.type);
  const merged = { ...base, ...el };
  merged.w = Math.max(10, +merged.w || base.w);
  merged.h = Math.max(4, +merged.h || base.h);
  merged.opacity = merged.opacity == null ? 1 : +merged.opacity;
  return merged;
}

/* Projetos antigos afetados pelo bug de troca de dispositivo ficavam com
   todos os blocos estreitos numa página desktop. Detecta para recomeçar limpo. */
function looksClamped(d) {
  const doc = d && d.doc;
  const els = d && d.elements;
  if (!doc || !Array.isArray(els) || els.length < 2) return false;
  if (doc.w < 1000) return false;
  return els.every((el) => (el.w || 0) <= 420);
}

/* ---------- histórico ---------- */
const snapshot = () => JSON.stringify({ name: state.name, doc: state.doc, device: state.device, elements: state.elements });

function commit(snap) {
  if (!snap || snap === snapshot()) return;
  state.past.push(snap);
  if (state.past.length > 80) state.past.shift();
  state.future.length = 0;
  afterChange();
}

function pushUndo() {
  state.past.push(snapshot());
  if (state.past.length > 80) state.past.shift();
  state.future.length = 0;
}

function restore(snap) {
  const d = JSON.parse(snap);
  state.name = d.name;
  state.doc = d.doc;
  state.elements = d.elements;
  state.device = d.device || deviceKeyForDoc();
  if (!getEl(state.selectedId)) state.selectedId = null;
  $('#docName').value = state.name;
  applyDoc();
  renderAll();
  afterChange(false);
}

let _saveTimer = 0;
function afterChange(saveNow = true) {
  updateHistoryButtons();
  if (saveNow) {
    clearTimeout(_saveTimer);
    _saveTimer = setTimeout(persist, 250);
  }
}

function undo() {
  if (!state.past.length) return;
  state.future.push(snapshot());
  restore(state.past.pop());
  toast('Desfeito');
}

function redo() {
  if (!state.future.length) return;
  state.past.push(snapshot());
  restore(state.future.pop());
  toast('Refeito');
}

function updateHistoryButtons() {
  $('#undoBtn').disabled = !state.past.length;
  $('#redoBtn').disabled = !state.future.length;
}

/* ---------- persistência ---------- */
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      name: state.name, doc: state.doc, elements: state.elements,
      grid: state.grid, showGrid: state.showGrid, snap: state.snap
    }));
  } catch (e) { /* quota */ }
}

function loadPersisted() {
  try {
    const fromOld = !localStorage.getItem(KEY);
    const raw = localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || !Array.isArray(d.elements)) return false;
    // projetos salvos com o bug antigo de troca de dispositivo (blocos espremidos no desktop)
    if (fromOld && looksClamped(d)) return false;
    state.name = d.name || 'Sem título';
    state.doc = { w: +d.doc?.w || 1280, h: +d.doc?.h || 1200, bg: d.doc?.bg || '#ffffff' };
    state.elements = d.elements.map(normalize).filter(Boolean);
    state.grid = clamp(+d.grid || 8, 2, 64);
    state.showGrid = d.showGrid !== false;
    state.snap = d.snap !== false;
    return true;
  } catch (e) { return false; }
}

/* ---------- documento / zoom ---------- */
function applyDoc() {
  artboard.style.width = state.doc.w + 'px';
  artboard.style.height = state.doc.h + 'px';
  artboard.style.backgroundColor = state.doc.bg;
  artboard.style.setProperty('--g', state.grid + 'px');
  artboard.classList.toggle('grid', state.showGrid);
  $('#docName').value = state.name;
  syncDeviceSeg();
  applyZoom();
}

function applyZoom() {
  artboard.style.transform = `scale(${state.zoom})`;
  wrap.style.width = state.doc.w * state.zoom + 'px';
  wrap.style.height = state.doc.h * state.zoom + 'px';
  $('#zoomLabel').textContent = Math.round(state.zoom * 100) + '%';
  updateOverlay();
}

function setZoom(z, fromFit) {
  state.zoom = clamp(Math.round(z * 100) / 100, 0.1, 2.5);
  if (!fromFit) state.autoZoom = false;
  applyZoom();
  persist();
}

function fitZoom() {
  const r = stageScroll.getBoundingClientRect();
  const z = Math.min((r.width - 110) / state.doc.w, (r.height - 110) / state.doc.h);
  state.autoZoom = true;
  setZoom(clamp(Math.floor(z * 100) / 100, 0.1, 1.5), true);
}

function syncDeviceSeg() {
  const btns = $('#deviceSeg').querySelectorAll('button');
  btns.forEach((b) => {
    const d = DEVICES[b.dataset.device];
    b.classList.toggle('on', d && d.w === state.doc.w && d.h === state.doc.h);
  });
}

/* ---------- render do canvas ---------- */
function paintNode(el, node) {
  node = node || artboard.querySelector(`.wf-el[data-id="${el.id}"]`);
  if (!node) {
    node = document.createElement('div');
    node.className = 'wf-el';
    node.dataset.id = el.id;
    artboard.appendChild(node);
  }
  node.innerHTML = innerHTMLFor(el);
  node.style.cssText = elStyle(el);
  node.dataset.type = el.type;
  node.classList.toggle('hidden', !!el.hidden);
  node.classList.toggle('locked', !!el.locked);
  return node;
}

function positionNode(el) {
  const node = artboard.querySelector(`.wf-el[data-id="${el.id}"]`);
  if (node) node.style.cssText = elStyle(el);
}

function renderAll() {
  artboard.querySelectorAll('.wf-el').forEach((n) => n.remove());
  state.elements.forEach((el) => paintNode(el));
  // garante a camada de seleção no topo
  if (selLayer.parentNode !== artboard) artboard.appendChild(selLayer);
  renderLayers();
  renderInspector();
  updateOverlay();
}

function updateOverlay() {
  const el = selected();
  if (!el || el.hidden) { selLayer.hidden = true; return; }
  selLayer.hidden = false;
  selLayer.style.left = el.x + 'px';
  selLayer.style.top = el.y + 'px';
  selLayer.style.width = el.w + 'px';
  selLayer.style.height = el.h + 'px';
  selLayer.style.setProperty('--hs', 9 / state.zoom + 'px');
}

/* ---------- camadas ---------- */
function renderLayers() {
  layersEl.innerHTML = '';
  [...state.elements].reverse().forEach((el) => {
    const row = document.createElement('div');
    row.className = 'layer' + (el.id === state.selectedId ? ' sel' : '') + (el.hidden ? ' hidden-el' : '');
    row.dataset.id = el.id;
    row.draggable = true;
    row.innerHTML = `
      <span class="swatch" style="background:${el.fill === 'transparent' ? '#475569' : el.fill}"></span>
      <span class="nm">${TYPES[el.type].label}</span>
      <button class="iconbtn" data-act="hide" title="${el.hidden ? 'Mostrar' : 'Ocultar'}">${ico(el.hidden ? 'eyeOff' : 'eye')}</button>
      <button class="iconbtn" data-act="lock" title="${el.locked ? 'Destravar' : 'Travar'}">${ico(el.locked ? 'lock' : 'unlock')}</button>`;
    layersEl.appendChild(row);
  });
  if (!state.elements.length) {
    layersEl.innerHTML = '<p class="side-hint" style="margin:4px 6px">Nenhum bloco ainda. Arraste um da paleta.</p>';
  }
}

/* ---------- paleta ---------- */
function buildPalette() {
  palette.innerHTML = '';
  GROUPS.forEach((g) => {
    const items = Object.entries(TYPES).filter(([, t]) => t.group === g);
    if (!items.length) return;
    const title = document.createElement('div');
    title.className = 'ptitle';
    title.textContent = g;
    palette.appendChild(title);

    items.forEach(([type, t]) => {
      const b = document.createElement('button');
      b.className = 'pal-item';
      b.draggable = true;
      b.dataset.type = type;
      b.title = `Adicionar ${t.label}`;
      b.innerHTML = `${miniHTML(type)}<span class="name">${t.label}</span>`;
      palette.appendChild(b);
    });
  });
}

/* ---------- seleção e arraste ---------- */
let drag = null;

function select(id) {
  state.selectedId = id && getEl(id) ? id : null;
  renderLayers();
  renderInspector();
  updateOverlay();
}

function startDrag(e, mode, dir) {
  const el = selected();
  if (!el || el.locked) return;
  drag = {
    el, mode, dir,
    start: { x: el.x, y: el.y, w: el.w, h: el.h, px: e.clientX, py: e.clientY },
    snap: snapshot(), moved: false
  };
  document.body.classList.add('dragging');
  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', onDragUp);
  e.preventDefault();
}

const q = (v, g) => Math.round(v / g) * g;

function onDragMove(e) {
  if (!drag) return;
  const dx = (e.clientX - drag.start.px) / state.zoom;
  const dy = (e.clientY - drag.start.py) / state.zoom;
  if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) drag.moved = true;

  const el = drag.el, s = drag.start;
  const g = (state.snap && !e.altKey) ? state.grid : 1;

  if (drag.mode === 'move') {
    el.x = clamp(q(s.x + dx, g), 0, Math.max(0, state.doc.w - el.w));
    el.y = clamp(q(s.y + dy, g), 0, Math.max(0, state.doc.h - el.h));
  } else {
    let l = s.x, t = s.y, r = s.x + s.w, b = s.y + s.h;
    const d = drag.dir;
    if (d.includes('w')) l = q(l + dx, g);
    if (d.includes('e')) r = q(r + dx, g);
    if (d.includes('n')) t = q(t + dy, g);
    if (d.includes('s')) b = q(b + dy, g);
    l = clamp(l, 0, state.doc.w - 24);
    t = clamp(t, 0, state.doc.h - 12);
    r = clamp(r, l + 24, state.doc.w);
    b = clamp(b, t + 12, state.doc.h);
    el.x = l; el.y = t; el.w = r - l; el.h = b - t;
  }
  positionNode(el);
  updateOverlay();
  syncGeomInputs(el);
}

function onDragUp() {
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', onDragUp);
  document.body.classList.remove('dragging');
  if (drag && drag.moved) commit(drag.snap);
  drag = null;
}

/* ---------- ações ---------- */
function addElement(el, opts = {}) {
  pushUndo();
  state.elements.push(el);
  state.selectedId = el.id;
  renderAll();
  afterChange();
  if (!opts.silent) toast(`${TYPES[el.type].label} adicionado`);
}

function deleteSelected() {
  const el = selected();
  if (!el) return;
  pushUndo();
  state.elements = state.elements.filter((x) => x.id !== el.id);
  state.selectedId = null;
  renderAll();
  afterChange();
  toast('Bloco removido');
}

function duplicateSelected() {
  const el = selected();
  if (!el) return;
  pushUndo();
  const copy = { ...JSON.parse(JSON.stringify(el)), id: uid(), x: el.x + 24, y: el.y + 24 };
  copy.x = clamp(copy.x, 0, Math.max(0, state.doc.w - copy.w));
  copy.y = clamp(copy.y, 0, Math.max(0, state.doc.h - copy.h));
  state.elements.push(copy);
  state.selectedId = copy.id;
  renderAll();
  afterChange();
  toast('Bloco duplicado');
}

function bringToFront() {
  const el = selected(); if (!el) return;
  pushUndo();
  state.elements = state.elements.filter((x) => x.id !== el.id);
  state.elements.push(el);
  renderAll(); afterChange();
}

function sendToBack() {
  const el = selected(); if (!el) return;
  pushUndo();
  state.elements = state.elements.filter((x) => x.id !== el.id);
  state.elements.unshift(el);
  renderAll(); afterChange();
}

function reorderLayer(fromId, toId) {
  if (!fromId || fromId === toId) return;
  const from = state.elements.findIndex((e) => e.id === fromId);
  const to = state.elements.findIndex((e) => e.id === toId);
  if (from < 0 || to < 0) return;
  pushUndo();
  const [item] = state.elements.splice(from, 1);
  state.elements.splice(to, 0, item);
  renderAll();
  afterChange();
}

/* ---------- eventos do canvas ---------- */
artboard.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  if (e.target.closest('.h')) return;
  const node = e.target.closest('.wf-el');
  if (!node) { select(null); return; }
  const id = node.dataset.id;
  if (state.selectedId !== id) select(id);
  startDrag(e, 'move');
});

selLayer.addEventListener('pointerdown', (e) => {
  const h = e.target.closest('.h');
  if (!h) return;
  startDrag(e, 'resize', h.dataset.dir);
});

artboard.addEventListener('dragover', (e) => {
  if (!e.dataTransfer.types.includes('text/plain')) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
  artboard.classList.add('dragover');
});

artboard.addEventListener('dragleave', (e) => {
  if (e.target === artboard) artboard.classList.remove('dragover');
});

artboard.addEventListener('drop', (e) => {
  artboard.classList.remove('dragover');
  const type = e.dataTransfer.getData('text/plain');
  if (!TYPES[type]) return;
  e.preventDefault();
  const r = artboard.getBoundingClientRect();
  const px = (e.clientX - r.left) / state.zoom;
  const py = (e.clientY - r.top) / state.zoom;
  const el = baseEl(type);
  el.w = Math.min(el.w, state.doc.w - 24);
  el.h = Math.min(el.h, state.doc.h - 24);
  el.x = clamp(q(px - el.w / 2, state.grid), 0, Math.max(0, state.doc.w - el.w));
  el.y = clamp(q(py - el.h / 2, state.grid), 0, Math.max(0, state.doc.h - el.h));
  addElement(el);
});

/* paleta: clique e drag */
palette.addEventListener('click', (e) => {
  const b = e.target.closest('.pal-item');
  if (!b) return;
  const el = baseEl(b.dataset.type);
  el.w = Math.min(el.w, state.doc.w - 24);
  el.h = Math.min(el.h, state.doc.h - 24);
  el.x = Math.round((state.doc.w - el.w) / 2);
  el.y = clamp(Math.round((stageScroll.scrollTop + 80) / state.zoom), 0, Math.max(0, state.doc.h - el.h));
  addElement(el);
});

palette.addEventListener('dragstart', (e) => {
  const b = e.target.closest('.pal-item');
  if (!b) return;
  e.dataTransfer.setData('text/plain', b.dataset.type);
  e.dataTransfer.effectAllowed = 'copy';
  b.classList.add('dragging');
});

palette.addEventListener('dragend', (e) => {
  const b = e.target.closest('.pal-item');
  if (b) b.classList.remove('dragging');
});

/* camadas: clique, travar/ocultar, reordenar */
layersEl.addEventListener('click', (e) => {
  const row = e.target.closest('.layer');
  if (!row) return;
  const id = row.dataset.id;
  const btn = e.target.closest('[data-act]');
  if (btn) {
    const el = getEl(id);
    if (!el) return;
    pushUndo();
    if (btn.dataset.act === 'hide') el.hidden = !el.hidden;
    if (btn.dataset.act === 'lock') el.locked = !el.locked;
    renderAll();
    afterChange();
    return;
  }
  select(id);
});

let layerDragId = null;
layersEl.addEventListener('dragstart', (e) => {
  const row = e.target.closest('.layer');
  if (!row) return;
  layerDragId = row.dataset.id;
  e.dataTransfer.effectAllowed = 'move';
  try { e.dataTransfer.setData('text/plain', layerDragId); } catch (err) { /* noop */ }
});

layersEl.addEventListener('dragover', (e) => {
  if (!layerDragId) return;
  e.preventDefault();
  const row = e.target.closest('.layer');
  layersEl.querySelectorAll('.dragover').forEach((n) => n.classList.remove('dragover'));
  if (row) row.classList.add('dragover');
});

layersEl.addEventListener('drop', (e) => {
  e.preventDefault();
  const row = e.target.closest('.layer');
  layersEl.querySelectorAll('.dragover').forEach((n) => n.classList.remove('dragover'));
  if (row && layerDragId) reorderLayer(layerDragId, row.dataset.id);
  layerDragId = null;
});

/* ---------- topbar ---------- */
$('#undoBtn').addEventListener('click', undo);
$('#redoBtn').addEventListener('click', redo);
$('#zoomIn').addEventListener('click', () => setZoom(state.zoom + 0.1));
$('#zoomOut').addEventListener('click', () => setZoom(state.zoom - 0.1));
$('#zoomLabel').addEventListener('click', fitZoom);
$('#fitBtn').addEventListener('click', fitZoom);

$('#deviceSeg').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-device]');
  if (!b) return;
  setDeviceSize(DEVICES[b.dataset.device], b.dataset.device);
});

function deviceKeyForDoc() {
  const key = Object.keys(DEVICES).find((k) => DEVICES[k].w === state.doc.w && DEVICES[k].h === state.doc.h);
  return key || 'custom';
}

/* Troca o tamanho da página guardando a geometria de cada bloco por dispositivo.
   Assim mobile → desktop volta exatamente como estava. */
function setDeviceSize(d, key) {
  if (!d) return;
  if (state.device === key && state.doc.w === d.w && state.doc.h === d.h) { fitZoom(); return; }

  pushUndo();
  const current = state.device || deviceKeyForDoc();
  const slot = (el) => (el.geo = el.geo || {});

  state.elements.forEach((el) => {
    slot(el)[current] = { x: el.x, y: el.y, w: el.w, h: el.h };
  });

  state.doc.w = d.w;
  state.doc.h = d.h;

  state.elements.forEach((el) => {
    const g = slot(el)[key];
    if (g) {
      el.x = g.x; el.y = g.y; el.w = g.w; el.h = g.h;
    } else {
      el.w = Math.min(el.w, d.w);
      el.h = Math.min(el.h, d.h);
      el.x = clamp(el.x, 0, Math.max(0, d.w - el.w));
      el.y = clamp(el.y, 0, Math.max(0, d.h - el.h));
      slot(el)[key] = { x: el.x, y: el.y, w: el.w, h: el.h };
    }
  });

  state.device = key;
  applyDoc();
  renderAll();
  fitZoom();
  afterChange();
}

$('#docName').addEventListener('input', (e) => {
  state.name = e.target.value;
  persist();
});

$('#gridChip').addEventListener('click', () => {
  state.showGrid = !state.showGrid;
  artboard.classList.toggle('grid', state.showGrid);
  syncChips();
  persist();
});

$('#snapChip').addEventListener('click', () => {
  state.snap = !state.snap;
  syncChips();
  persist();
});

function syncChips() {
  $('#gridChip').classList.toggle('on', state.showGrid);
  $('#snapChip').classList.toggle('on', state.snap);
}

/* ctrl + roda = zoom */
stageScroll.addEventListener('wheel', (e) => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  setZoom(state.zoom + (e.deltaY > 0 ? -0.05 : 0.05));
}, { passive: false });

/* reajusta o zoom automático quando a janela muda de tamanho */
let rzTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(rzTimer);
  rzTimer = setTimeout(() => { if (state.autoZoom) fitZoom(); }, 150);
});

/* ---------- teclado ---------- */
window.addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;

  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    (e.shiftKey ? redo : undo)();
    return;
  }
  if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (mod && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelected(); return; }
  if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); persist(); toast('Projeto salvo no navegador'); return; }

  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (selected()) { e.preventDefault(); deleteSelected(); }
    return;
  }
  if (e.key === 'Escape') { select(null); return; }

  const el = selected();
  if (el && e.key.startsWith('Arrow')) {
    e.preventDefault();
    const step = e.shiftKey ? 1 : state.grid;
    const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
    const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
    pushUndo();
    el.x = clamp(el.x + dx, 0, Math.max(0, state.doc.w - el.w));
    el.y = clamp(el.y + dy, 0, Math.max(0, state.doc.h - el.h));
    positionNode(el);
    updateOverlay();
    syncGeomInputs(el);
    afterChange();
  }
});

/* ícones */
document.querySelectorAll('[data-ico]').forEach((b) => {
  b.insertAdjacentHTML('afterbegin', ico(b.dataset.ico));
});
