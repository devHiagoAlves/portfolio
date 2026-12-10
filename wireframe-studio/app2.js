/* =========================================================================
   app2.js — inspetor de propriedades, exportações e inicialização
   ========================================================================= */

let editSnap = null;

const safeColor = (c) => (c && c !== 'transparent') ? c : '#ffffff';

/* ---------- painel de propriedades ---------- */
function numField(field, label, value, step) {
  return `<label class="field"><span>${label}</span>
    <input class="inp" type="number" step="${step || 1}" value="${Math.round(value * 100) / 100}" data-field="${field}">
  </label>`;
}

function elPanel(el) {
  const t = TYPES[el.type];
  return `
  <div class="insp-head">
    <div><strong>${t.label}</strong><small>${t.group}</small></div>
    <div class="head-actions">
      <button class="btn icon ghost" data-act="dup" title="Duplicar (Ctrl+D)">${ico('copy')}</button>
      <button class="btn icon ghost danger" data-act="delete" title="Excluir (Del)">${ico('trash')}</button>
    </div>
  </div>

  <div class="group">
    <div class="glabel">Posição e tamanho</div>
    <div class="grid2">
      ${numField('x', 'X', el.x)}${numField('y', 'Y', el.y)}
      ${numField('w', 'Largura', el.w)}${numField('h', 'Altura', el.h)}
    </div>
  </div>

  <div class="group">
    <div class="glabel">Aparência</div>
    <div class="grid2">
      <label class="field"><span>Fundo</span>
        <div class="colorwrap">
          <input class="inp" type="color" data-field="fill" value="${safeColor(el.fill)}" ${el.fill === 'transparent' ? 'disabled' : ''}>
          <button class="mini" data-act="no-fill" title="Sem preenchimento">∅</button>
        </div>
      </label>
      <label class="field"><span>Borda</span>
        <div class="colorwrap">
          <input class="inp" type="color" data-field="stroke" value="${safeColor(el.stroke)}" ${el.stroke === 'transparent' ? 'disabled' : ''}>
          <button class="mini" data-act="no-stroke" title="Sem borda">∅</button>
        </div>
      </label>
      ${numField('sw', 'Espessura', el.sw)}
      ${numField('radius', 'Raio', el.radius)}
    </div>
    <label class="field" style="margin-top:10px">
      <span>Opacidade · <b style="color:#c7d2e3">${Math.round(el.opacity * 100)}%</b></span>
      <input class="range" type="range" min="0.05" max="1" step="0.05" value="${el.opacity}" data-field="opacity">
    </label>
  </div>

  ${t.text ? `
  <div class="group">
    <div class="glabel">Texto</div>
    <label class="field"><span>Conteúdo</span>
      <textarea class="inp" rows="3" data-field="text">${esc(el.text)}</textarea>
    </label>
    <div class="grid2" style="margin-top:8px">
      ${numField('fontSize', 'Tamanho', el.fontSize)}
      <label class="field"><span>Peso</span>
        <select class="inp" data-field="weight">
          ${[400, 500, 600, 700, 800].map((w) => `<option value="${w}" ${+el.weight === w ? 'selected' : ''}>${w}</option>`).join('')}
        </select>
      </label>
    </div>
    <div class="grid2" style="margin-top:8px">
      <label class="field"><span>Cor</span>
        <input class="inp" type="color" data-field="color" value="${safeColor(el.color)}">
      </label>
      <label class="field"><span>Alinhamento</span>
        <select class="inp" data-field="align">
          ${[['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']].map(([v, l]) => `<option value="${v}" ${el.align === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </label>
    </div>
  </div>` : ''}

  <div class="group">
    <div class="glabel">Organização</div>
    <div class="btnrow">
      <button class="btn" data-act="front">${ico('front')} Frente</button>
      <button class="btn" data-act="back">${ico('back')} Trás</button>
      <button class="btn" data-act="dup">${ico('copy')} Duplicar</button>
      <button class="btn" data-act="delete">${ico('trash')} Excluir</button>
    </div>
  </div>`;
}

function docPanel() {
  const d = state.doc;
  const preset = (name, dev) => `<button data-preset="${name}" class="${d.w === DEVICES[name].w && d.h === DEVICES[name].h ? 'on' : ''}">${dev}</button>`;
  return `
  <div class="insp-head">
    <div><strong>Documento</strong><small>${d.w} × ${d.h} px</small></div>
  </div>

  <div class="group">
    <div class="glabel">Tamanho da página</div>
    <div class="grid2">
      <label class="field"><span>Largura</span><input class="inp" type="number" value="${d.w}" data-doc="w"></label>
      <label class="field"><span>Altura</span><input class="inp" type="number" value="${d.h}" data-doc="h"></label>
    </div>
    <div class="presets">
      ${preset('desktop', 'Desktop')}${preset('tablet', 'Tablet')}${preset('mobile', 'Mobile')}
    </div>
  </div>

  <div class="group">
    <div class="glabel">Aparência e grade</div>
    <div class="grid2">
      <label class="field"><span>Fundo</span><input class="inp" type="color" value="${d.bg}" data-doc="bg"></label>
      <label class="field"><span>Grade (px)</span><input class="inp" type="number" min="2" max="64" value="${state.grid}" data-doc2="grid"></label>
    </div>
    <div class="switch" data-toggle="showGrid">Grade visível <span class="track ${state.showGrid ? 'on' : ''}"></span></div>
    <div class="switch" data-toggle="snap">Ímã / snap <span class="track ${state.snap ? 'on' : ''}"></span></div>
  </div>

  <div class="group">
    <div class="glabel">Projeto</div>
    <div class="btnrow">
      <button class="btn" data-act="demo">Carregar exemplo</button>
      <button class="btn danger" data-act="clear">Limpar página</button>
    </div>
    <p class="hintp">${state.elements.length} bloco(s) nesta página. O projeto é salvo automaticamente no navegador.</p>
  </div>

  <div class="group">
    <div class="glabel">Atalhos</div>
    <div class="kbdrow"><span>Desfazer</span><span>Ctrl + Z</span></div>
    <div class="kbdrow"><span>Refazer</span><span>Ctrl + Shift + Z</span></div>
    <div class="kbdrow"><span>Duplicar</span><span>Ctrl + D</span></div>
    <div class="kbdrow"><span>Remover</span><span>Del</span></div>
    <div class="kbdrow"><span>Mover 1px</span><span>Shift + setas</span></div>
  </div>`;
}

function renderInspector() {
  const el = selected();
  inspector.innerHTML = el ? elPanel(el) : docPanel();
}

function syncGeomInputs(el) {
  ['x', 'y', 'w', 'h'].forEach((k) => {
    const inp = inspector.querySelector(`[data-field="${k}"]`);
    if (inp && document.activeElement !== inp) inp.value = Math.round(el[k]);
  });
}

/* ---------- eventos do inspetor ---------- */
inspector.addEventListener('focusin', (e) => {
  const t = e.target;
  if (t.dataset && (t.dataset.field || t.dataset.doc || t.dataset.doc2)) {
    if (!editSnap) editSnap = snapshot();
  }
});

inspector.addEventListener('focusout', () => {
  if (editSnap) { commit(editSnap); editSnap = null; }
});

inspector.addEventListener('input', (e) => {
  const t = e.target;
  const f = t.dataset.field;

  if (f) {
    const el = selected();
    if (!el) return;
    const val = t.value;
    if (val === '') return;

    if (['x', 'y', 'w', 'h', 'sw', 'radius', 'fontSize'].includes(f)) {
      let n = parseFloat(val);
      if (Number.isNaN(n)) return;
      if (f === 'w') n = clamp(n, 24, state.doc.w - el.x);
      if (f === 'h') n = clamp(n, 12, state.doc.h - el.y);
      if (f === 'x') n = clamp(n, 0, Math.max(0, state.doc.w - el.w));
      if (f === 'y') n = clamp(n, 0, Math.max(0, state.doc.h - el.h));
      if (f === 'sw') n = clamp(n, 0, 24);
      if (f === 'radius') n = clamp(n, 0, 999);
      if (f === 'fontSize') n = clamp(n, 6, 200);
      el[f] = n;
      if (['x', 'y', 'w', 'h'].includes(f)) { positionNode(el); updateOverlay(); }
      else paintNode(el);
      return;
    }

    if (f === 'opacity') {
      el.opacity = clamp(parseFloat(val) || 0.05, 0.05, 1);
      paintNode(el);
      const b = t.parentElement.querySelector('b');
      if (b) b.textContent = Math.round(el.opacity * 100) + '%';
      return;
    }

    el[f] = val;
    paintNode(el);
    if (f === 'weight' || f === 'align') renderInspector();
    return;
  }

  const d = t.dataset.doc;
  if (d) {
    if (d === 'w' || d === 'h') {
      const n = clamp(parseInt(t.value, 10) || 0, 200, 8000);
      if (!t.value) return;
      state.device = 'custom';
      state.doc[d] = n;
      applyDoc();
      const sub = inspector.querySelector('.insp-head small');
      if (sub) sub.textContent = `${state.doc.w} × ${state.doc.h} px`;
      return;
    }
    if (d === 'bg') { state.doc.bg = t.value; applyDoc(); return; }
  }

  if (t.dataset.doc2 === 'grid') {
    const n = clamp(parseInt(t.value, 10) || 8, 2, 64);
    if (!t.value) return;
    state.grid = n;
    applyDoc();
    return;
  }
});

inspector.addEventListener('change', () => {
  if (editSnap) { commit(editSnap); editSnap = null; }
});

inspector.addEventListener('click', (e) => {
  const toggle = e.target.closest('[data-toggle]');
  if (toggle) {
    const k = toggle.dataset.toggle;
    state[k] = !state[k];
    toggle.querySelector('.track')?.classList.toggle('on', state[k]);
    artboard.classList.toggle('grid', state.showGrid);
    syncChips();
    persist();
    return;
  }

  const preset = e.target.closest('[data-preset]');
  if (preset) {
    const dev = DEVICES[preset.dataset.preset];
    if (!dev) return;
    setDeviceSize(dev, preset.dataset.preset);
    return;
  }

  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  const el = selected();

  if (act === 'delete') { deleteSelected(); return; }
  if (act === 'dup') { duplicateSelected(); return; }
  if (act === 'front') { bringToFront(); return; }
  if (act === 'back') { sendToBack(); return; }
  if (act === 'demo') {
    if (!confirm('Substituir o conteúdo atual pelo exemplo?')) return;
    const d = demoProject();
    pushUndo();
    state.name = d.name; state.doc = d.doc; state.elements = d.elements; state.selectedId = null;
    state.device = deviceKeyForDoc();
    applyDoc(); renderAll(); fitZoom(); afterChange();
    toast('Exemplo carregado');
    return;
  }
  if (act === 'clear') {
    if (!state.elements.length) return;
    if (!confirm('Remover todos os blocos desta página?')) return;
    pushUndo();
    state.elements = [];
    state.selectedId = null;
    renderAll(); afterChange();
    toast('Página limpa');
    return;
  }

  if (!el) return;
  if (act === 'no-fill') {
    pushUndo();
    el.fill = el.fill === 'transparent' ? '#ffffff' : 'transparent';
    paintNode(el); renderInspector(); afterChange();
    return;
  }
  if (act === 'no-stroke') {
    pushUndo();
    el.stroke = el.stroke === 'transparent' ? '#e2e8f0' : 'transparent';
    paintNode(el); renderInspector(); afterChange();
    return;
  }
});

/* ---------- exportações ---------- */
const safeName = () => (state.name || 'wireframe').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'wireframe';

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}

function exportPNG() {
  const S = 2;
  const c = document.createElement('canvas');
  c.width = Math.round(state.doc.w * S);
  c.height = Math.round(state.doc.h * S);
  const ctx = c.getContext('2d');
  ctx.scale(S, S);
  ctx.fillStyle = state.doc.bg;
  ctx.fillRect(0, 0, state.doc.w, state.doc.h);
  state.elements.filter((e) => !e.hidden).forEach((el) => drawEl(ctx, el));
  c.toBlob((blob) => {
    if (!blob) { toast('Não foi possível gerar o PNG'); return; }
    downloadBlob(blob, safeName() + '.png');
    toast('PNG exportado');
  }, 'image/png');
}

function buildHTML() {
  const css = document.getElementById('wfStyles').textContent;
  const els = state.elements.map((el) =>
    `<div class="wf-el${el.hidden ? ' hidden' : ''}" style="${elStyle(el)}">${innerHTMLFor(el)}</div>`
  ).join('\n      ');

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(state.name)}</title>
<style>${css}</style>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;padding:40px;
       background:#eef1f6;font-family:Inter,system-ui,sans-serif}
  .wf-page{width:${state.doc.w}px;height:${state.doc.h}px;background:${state.doc.bg};
           box-shadow:0 24px 70px rgba(15,23,42,.18)}
</style>
</head>
<body>
  <div class="wf-page">
      ${els}
  </div>
</body>
</html>`;
}

function exportHTML() {
  downloadBlob(new Blob([buildHTML()], { type: 'text/html;charset=utf-8' }), safeName() + '.html');
  toast('HTML exportado');
}

function exportJSON() {
  const data = { app: 'wireframe-studio', version: 1, name: state.name, doc: state.doc, elements: state.elements };
  downloadBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), safeName() + '.json');
  toast('Projeto exportado em JSON');
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const d = JSON.parse(reader.result);
      if (!d || !Array.isArray(d.elements)) throw new Error('formato');
      pushUndo();
      state.name = d.name || file.name.replace(/\.json$/i, '');
      state.doc = {
        w: clamp(+d.doc?.w || 1280, 200, 8000),
        h: clamp(+d.doc?.h || 1200, 200, 8000),
        bg: d.doc?.bg || '#ffffff'
      };
      state.elements = d.elements.map(normalize).filter(Boolean);
      state.selectedId = null;
      state.device = deviceKeyForDoc();
      applyDoc();
      renderAll();
      fitZoom();
      afterChange();
      toast('Projeto importado');
    } catch (err) {
      toast('Arquivo JSON inválido');
    }
  };
  reader.readAsText(file);
}

function newProject() {
  if (state.elements.length && !confirm('Começar um wireframe em branco? O projeto atual será descartado.')) return;
  pushUndo();
  state.name = 'Sem título';
  state.doc = { w: 1280, h: 1200, bg: '#ffffff' };
  state.elements = [];
  state.selectedId = null;
  state.device = 'desktop';
  applyDoc();
  renderAll();
  fitZoom();
  afterChange();
  toast('Novo wireframe');
}

function handleExport(kind) {
  if (kind === 'png') exportPNG();
  if (kind === 'html') exportHTML();
  if (kind === 'json') exportJSON();
  if (kind === 'import') $('#fileInput').click();
  if (kind === 'new') newProject();
}

/* ---------- menu de exportação ---------- */
const menu = $('#exportMenu');
$('#exportBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  menu.hidden = !menu.hidden;
});
document.addEventListener('click', (e) => {
  if (menu.hidden) return;
  if (e.target.closest('#exportMenu') || e.target.closest('#exportBtn')) return;
  menu.hidden = true;
});
menu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-exp]');
  if (!b) return;
  menu.hidden = true;
  handleExport(b.dataset.exp);
});

$('#fileInput').addEventListener('change', (e) => {
  const f = e.target.files && e.target.files[0];
  if (f) importJSON(f);
  e.target.value = '';
});

/* ---------- inicialização ---------- */
(function init() {
  const restored = loadPersisted();
  if (!restored) {
    const d = demoProject();
    state.name = d.name;
    state.doc = d.doc;
    state.elements = d.elements;
  }
  state.device = deviceKeyForDoc();
  buildPalette();
  syncChips();
  applyDoc();
  renderAll();
  updateHistoryButtons();
  requestAnimationFrame(fitZoom);
  persist();
})();
