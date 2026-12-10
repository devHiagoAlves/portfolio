/* =========================================================================
   render.js — definição dos blocos, markup interno e desenho no canvas (PNG)
   ========================================================================= */

const uid = () => Math.random().toString(36).slice(2, 9);

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const num = (v) => Math.round(v * 100) / 100;

/* -------------------------------------------------------------------------
   Definição dos tipos de bloco
   ------------------------------------------------------------------------- */
const TYPES = {
  /* Estrutura */
  navbar: {
    group: 'Estrutura', label: 'Navbar', w: 1120, h: 72,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 14, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  hero: {
    group: 'Estrutura', label: 'Hero', w: 1120, h: 420, text: true,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 18, opacity: 1, color: '#0f172a', fontSize: 40, weight: 800, align: 'center', text: 'Uma headline que vende a ideia' }
  },
  section: {
    group: 'Estrutura', label: 'Seção', w: 1120, h: 280,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 14, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  divider: {
    group: 'Estrutura', label: 'Divisor', w: 1120, h: 2,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  footer: {
    group: 'Estrutura', label: 'Footer', w: 1120, h: 200,
    props: { fill: '#0f172a', stroke: 'transparent', sw: 0, radius: 16, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  sidebar: {
    group: 'Estrutura', label: 'Sidebar', w: 240, h: 620,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 14, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },

  /* Conteúdo */
  heading: {
    group: 'Conteúdo', label: 'Título', w: 600, h: 64, text: true,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 40, weight: 700, align: 'left', text: 'Título da seção' }
  },
  text: {
    group: 'Conteúdo', label: 'Parágrafo', w: 560, h: 84, text: true,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#475569', fontSize: 16, weight: 400, align: 'left', text: 'Texto de apoio para explicar a proposta de valor em uma ou duas frases curtas.' }
  },
  button: {
    group: 'Conteúdo', label: 'Botão', w: 190, h: 48, text: true,
    props: { fill: '#0f172a', stroke: 'transparent', sw: 0, radius: 10, opacity: 1, color: '#ffffff', fontSize: 15, weight: 600, align: 'center', text: 'Começar agora' }
  },
  image: {
    group: 'Conteúdo', label: 'Imagem', w: 480, h: 320,
    props: { fill: '#f8fafc', stroke: '#e2e8f0', sw: 1, radius: 12, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  video: {
    group: 'Conteúdo', label: 'Vídeo', w: 480, h: 320,
    props: { fill: '#f8fafc', stroke: '#e2e8f0', sw: 1, radius: 12, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  icon: {
    group: 'Conteúdo', label: 'Ícone', w: 68, h: 68,
    props: { fill: '#f1f5f9', stroke: '#e2e8f0', sw: 1, radius: 18, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  avatar: {
    group: 'Conteúdo', label: 'Avatar', w: 68, h: 68,
    props: { fill: '#e2e8f0', stroke: 'transparent', sw: 0, radius: 999, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  list: {
    group: 'Conteúdo', label: 'Lista', w: 380, h: 200,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  card: {
    group: 'Conteúdo', label: 'Card', w: 330, h: 340,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 14, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  cardgrid: {
    group: 'Conteúdo', label: 'Grade de cards', w: 1120, h: 360,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },

  /* Formulário */
  input: {
    group: 'Formulário', label: 'Campo', w: 350, h: 78,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  textarea: {
    group: 'Formulário', label: 'Textarea', w: 350, h: 150,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  select: {
    group: 'Formulário', label: 'Select', w: 350, h: 78,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  checkbox: {
    group: 'Formulário', label: 'Checkbox', w: 240, h: 28,
    props: { fill: 'transparent', stroke: 'transparent', sw: 1, radius: 0, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  form: {
    group: 'Formulário', label: 'Formulário', w: 400, h: 440,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 16, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },

  /* Dados */
  table: {
    group: 'Dados', label: 'Tabela', w: 760, h: 320,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 12, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  chart: {
    group: 'Dados', label: 'Gráfico', w: 520, h: 300,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 12, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  },
  map: {
    group: 'Dados', label: 'Mapa', w: 760, h: 420,
    props: { fill: '#ffffff', stroke: '#e2e8f0', sw: 1, radius: 12, opacity: 1, color: '#0f172a', fontSize: 14, weight: 600, align: 'left', text: '' }
  }
};

const GROUPS = ['Estrutura', 'Conteúdo', 'Formulário', 'Dados'];

/* Cria um elemento com valores padrão (sem limites de página). */
function baseEl(type) {
  const t = TYPES[type];
  return {
    id: uid(), type, x: 0, y: 0, w: t.w, h: t.h,
    ...JSON.parse(JSON.stringify(t.props))
  };
}

/* CSS inline de um elemento posicionado. */
function elStyle(el) {
  const p = [
    `left:${el.x}px`, `top:${el.y}px`,
    `width:${el.w}px`, `height:${el.h}px`,
    `opacity:${el.opacity}`
  ];
  p.push(`background:${el.fill === 'transparent' ? 'transparent' : el.fill}`);
  if (el.stroke && el.stroke !== 'transparent' && el.sw > 0) p.push(`border:${el.sw}px solid ${el.stroke}`);
  if (el.radius) p.push(`border-radius:${el.radius}px`);
  return p.join(';');
}

/* -------------------------------------------------------------------------
   Markup interno de cada bloco (usado no canvas, nas miniaturas e no export)
   ------------------------------------------------------------------------- */
const PH_SVG = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
  '<line x1="0" y1="0" x2="100" y2="100"></line>' +
  '<line x1="100" y1="0" x2="0" y2="100"></line></svg>';

function innerHTMLFor(el) {
  const t = el.type;
  switch (t) {
    case 'heading':
    case 'text': {
      const head = t === 'heading';
      if (!el.text) {
        return `<div class="wf-body" style="display:flex;flex-direction:column;gap:8px;justify-content:center">
          <span class="wf-bar d" style="width:70%;height:12px"></span>
          <span class="wf-bar" style="width:95%"></span>
          <span class="wf-bar" style="width:82%"></span>
        </div>`;
      }
      const style = `font-size:${el.fontSize}px;font-weight:${el.weight};color:${el.color};text-align:${el.align};` +
        `line-height:${head ? 1.16 : 1.5};letter-spacing:${el.fontSize > 26 ? '-.02em' : '0'}`;
      return `<div class="${head ? 'wf-txt' : 'wf-body'}" style="${style}">${esc(el.text)}</div>`;
    }

    case 'button':
      return `<div class="wf-label" style="font-size:${el.fontSize}px;font-weight:${el.weight};color:${el.color};text-align:${el.align}">${esc(el.text) || '&nbsp;'}</div>`;

    case 'navbar':
      return `<div class="wf-nav">
        <div class="wf-brand"><span class="wf-mark"></span><span class="wf-bar d" style="width:64px;height:10px"></span></div>
        <div class="wf-links"><span>Produto</span><span>Recursos</span><span>Preços</span><span>Contato</span></div>
        <div class="wf-nav-btn"></div>
      </div>`;

    case 'hero':
      return `<div class="wf-hero">
        <span class="wf-eyebrow"></span>
        <h1 style="font-size:${el.fontSize}px;font-weight:${el.weight};color:${el.color}">${esc(el.text) || 'Título principal'}</h1>
        <p>Subtítulo curto explicando a proposta de valor do produto.</p>
        <div class="wf-ctas"><span class="wf-cta"></span><span class="wf-cta ghost"></span></div>
      </div>`;

    case 'section':
      return `<div class="wf-sec"><span>Seção</span></div>`;

    case 'divider':
      return `<div class="wf-hr-wrap"><div class="wf-hr"></div></div>`;

    case 'footer':
      return `<div class="wf-foot">
        <div class="wf-fcol"><span class="wf-mark"></span><span class="wf-bar" style="width:72%"></span><span class="wf-bar" style="width:52%"></span></div>
        ${[0, 1, 2].map(() => `<div class="wf-fcol"><span class="wf-bar d" style="width:52%;height:9px"></span>
          <span class="wf-bar" style="width:80%"></span><span class="wf-bar" style="width:62%"></span>
          <span class="wf-bar" style="width:72%"></span></div>`).join('')}
      </div>`;

    case 'sidebar':
      return `<div class="wf-side">
        ${[74, 58, 66, 52, 62, 48].map((w, i) => `<div class="wf-side-row ${i === 0 ? 'active' : ''}">
          <i></i><span class="wf-bar ${i === 0 ? 'd' : ''}" style="width:${w}%"></span></div>`).join('')}
      </div>`;

    case 'list':
      return `<div class="wf-list">
        ${[80, 64, 72, 58].map((w, i) => `<div class="wf-li"><span class="wf-tick"></span>
          <span class="wf-bar ${i ? '' : 'd'}" style="width:${w}%"></span></div>`).join('')}
      </div>`;

    case 'image':
      return `<div class="wf-ph">${PH_SVG}<span class="tag">Imagem</span></div>`;

    case 'video':
      return `<div class="wf-ph">${PH_SVG}<span class="wf-play"></span></div>`;

    case 'map':
      return `<div class="wf-map"><span class="wf-pin"></span></div>`;

    case 'card':
      return `<div class="wf-card-in">
        <div class="wf-thumb">${PH_SVG}</div>
        <div class="wf-card-txt">
          <span class="wf-bar d" style="width:55%;height:10px"></span>
          <span class="wf-bar" style="width:94%"></span>
          <span class="wf-bar" style="width:70%"></span>
        </div>
      </div>`;

    case 'cardgrid':
      return `<div class="wf-cards">${[0, 1, 2].map(() => `<div class="wf-mini">
        <div class="wf-thumb">${PH_SVG}</div>
        <div class="wf-card-txt">
          <span class="wf-bar d" style="width:60%;height:9px"></span>
          <span class="wf-bar" style="width:92%"></span>
          <span class="wf-bar" style="width:66%"></span>
        </div></div>`).join('')}</div>`;

    case 'input':
      return `<div class="wf-fieldgrp"><span class="wf-lab"></span><div class="wf-input"></div></div>`;

    case 'textarea':
      return `<div class="wf-fieldgrp"><span class="wf-lab"></span>
        <div class="wf-input tall">
          <span class="wf-bar" style="width:86%"></span>
          <span class="wf-bar" style="width:70%"></span>
          <span class="wf-bar" style="width:44%"></span>
        </div></div>`;

    case 'select':
      return `<div class="wf-fieldgrp"><span class="wf-lab"></span>
        <div class="wf-input wf-select"><span class="wf-bar" style="width:46%"></span><i></i></div></div>`;

    case 'checkbox':
      return `<div class="wf-check"><span class="wf-box"></span><span class="wf-bar" style="width:62%"></span></div>`;

    case 'form':
      return `<div class="wf-form">
        <span class="wf-bar d" style="width:46%;height:12px"></span>
        <span class="wf-bar" style="width:72%"></span>
        <div class="wf-input"></div>
        <div class="wf-input"></div>
        <div class="wf-input tall" style="flex:1"></div>
        <div class="wf-submit"></div>
      </div>`;

    case 'table':
      return `<div class="wf-table">
        <div class="wf-tr head"><span></span><span></span><span></span><span></span></div>
        ${[0, 1, 2].map(() => `<div class="wf-tr"><span></span><span></span><span></span><span></span></div>`).join('')}
      </div>`;

    case 'chart':
      return `<div class="wf-chart">
        <div class="wf-bars">${[46, 72, 58, 90, 66, 82].map(h => `<i style="height:${h}%"></i>`).join('')}</div>
        <div class="wf-axis"></div>
      </div>`;

    case 'icon':
      return `<div class="wf-icn"></div>`;

    case 'avatar':
      return `<div class="wf-ava"></div>`;
  }
  return '';
}

/* Miniaturas da paleta */
function miniHTML(type) {
  const el = baseEl(type);
  el.x = 0; el.y = 0;
  let s = Math.min(0.75, Math.max(48 / el.w, 32 / el.h));
  if (el.h < 10) s = Math.min(s, 2);
  const inner = innerHTMLFor(el);
  const bg = el.fill === 'transparent' ? '#fff' : el.fill;
  const border = (el.stroke && el.stroke !== 'transparent' && el.sw > 0) ? `border:1px solid ${el.stroke};` : '';
  const radius = el.radius ? `border-radius:${Math.min(el.radius, 8)}px;` : '';
  return `<span class="mini" style="background:${bg}">
    <span class="mini-in" style="width:${el.w}px;height:${el.h}px;${border}${radius}transform:scale(${s})">${inner}</span>
  </span>`;
}

/* -------------------------------------------------------------------------
   Exportação em PNG — desenho manual no canvas
   ------------------------------------------------------------------------- */
function rr(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, Math.max(0, w), Math.max(0, h), r);
  ctx.fill();
}

function wrapLines(ctx, text, maxW) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const wd of words) {
    const test = cur ? cur + ' ' + wd : wd;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = wd; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawText(ctx, el, pad) {
  pad = pad || 0;
  const fs = el.fontSize || 16;
  ctx.font = `${el.weight || 400} ${fs}px Inter, Arial, sans-serif`;
  ctx.fillStyle = el.color || '#0f172a';
  ctx.textBaseline = 'top';
  ctx.textAlign = el.align === 'center' ? 'center' : el.align === 'right' ? 'right' : 'left';
  const maxW = el.w - pad * 2;
  const lines = wrapLines(ctx, el.text || '', maxW);
  const lh = fs * (el.type === 'heading' ? 1.16 : 1.5);
  const total = lines.length * lh;
  const x = el.align === 'center' ? el.x + el.w / 2 : el.align === 'right' ? el.x + el.w - pad : el.x + pad;
  let y = el.y + pad;
  if (el.type === 'heading' || el.type === 'button') y = el.y + (el.h - total) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln.trim(), x, y + i * lh));
}

function drawEl(ctx, el) {
  const { x, y, w, h } = el;
  ctx.save();
  ctx.globalAlpha = el.opacity == null ? 1 : el.opacity;
  rr(ctx, x, y, w, h, el.radius || 0);
  if (el.fill && el.fill !== 'transparent') { ctx.fillStyle = el.fill; ctx.fill(); }
  if (el.stroke && el.stroke !== 'transparent' && el.sw > 0) {
    ctx.strokeStyle = el.stroke; ctx.lineWidth = el.sw; ctx.stroke();
  }
  ctx.clip();

  const G = '#e2e8f0', D = '#cbd5e1';
  const bar = (bx, by, bw, bh, c) => fillRR(ctx, bx, by, bw, bh, Math.min(3, bh / 2), c || G);
  const cx = x + w / 2, cy = y + h / 2;

  switch (el.type) {
    case 'heading':
    case 'text':
      if (el.text) drawText(ctx, el);
      else { bar(x, y + 8, w * 0.7, 12, D); bar(x, y + 28, w, 8); bar(x, y + 44, w * 0.82, 8); }
      break;

    case 'button':
      drawText(ctx, el);
      break;

    case 'hero': {
      fillRR(ctx, cx - 60, y + h * 0.2, 120, 22, 999, '#eef2ff');
      const title = { ...el, type: 'heading', y: y + h * 0.3, h: h * 0.3, w: w * 0.74 };
      title.x = x + (w - w * 0.74) / 2;
      drawText(ctx, title);
      bar(cx - w * 0.25, y + h * 0.62, w * 0.5, 8, '#94a3b8');
      fillRR(ctx, cx - 135, y + h * 0.74, 132, 42, 9, '#0f172a');
      fillRR(ctx, cx + 5, y + h * 0.74, 118, 42, 9, '#fff');
      ctx.strokeStyle = D; ctx.lineWidth = 1;
      rr(ctx, cx + 5, y + h * 0.74, 118, 42, 9); ctx.stroke();
      break;
    }

    case 'navbar': {
      fillRR(ctx, x + 22, cy - 13, 26, 26, 8, '#0f172a');
      bar(x + 58, cy - 4, 64, 8, D);
      const links = [0, 1, 2, 3];
      links.forEach((i) => bar(x + w - 380 + i * 78, cy - 3, 58, 6, '#94a3b8'));
      fillRR(ctx, x + w - 126, cy - 18, 104, 36, 9, '#0f172a');
      break;
    }

    case 'image':
    case 'video': {
      ctx.strokeStyle = D; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h);
      ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
      const label = el.type === 'video' ? 'Vídeo' : 'Imagem';
      ctx.font = '500 11px Inter, Arial, sans-serif';
      const tw = ctx.measureText(label).width + 18;
      fillRR(ctx, cx - tw / 2, cy - 12, tw, 24, 6, '#fff');
      ctx.strokeStyle = G; rr(ctx, cx - tw / 2, cy - 12, tw, 24, 6); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, cy + 1);
      break;
    }

    case 'section': {
      ctx.setLineDash([6, 5]); ctx.strokeStyle = D; ctx.lineWidth = 1.5;
      rr(ctx, x + 1, y + 1, w - 2, h - 2, 9); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '600 10px Inter, Arial, sans-serif'; ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('SEÇÃO', x + 16, y + 15);
      break;
    }

    case 'divider':
      fillRR(ctx, x, y + h / 2, w, 1.5, 0, D);
      break;

    case 'footer': {
      const cols = 4; const gap = 26; const cw = (w - 56 - gap * 3) / cols;
      for (let i = 0; i < cols; i++) {
        const bx = x + 28 + i * (cw + gap);
        if (i === 0) fillRR(ctx, bx, y + 28, 26, 26, 8, '#6366f1');
        bar(bx, y + 68, cw * 0.7, 8, '#475569');
        bar(bx, y + 86, cw * 0.85, 8, '#334155');
        bar(bx, y + 104, cw * 0.6, 8, '#334155');
      }
      break;
    }

    case 'sidebar':
      for (let i = 0; i < 6; i++) {
        const ry = y + 14 + i * 46;
        if (i === 0) fillRR(ctx, x + 12, ry, w - 24, 38, 8, '#eef2ff');
        fillRR(ctx, x + 24, ry + 12, 14, 14, 4, i === 0 ? '#6366f1' : D);
        bar(x + 46, ry + 15, (w - 80) * 0.8, 8, i === 0 ? D : G);
      }
      break;

    case 'list':
      for (let i = 0; i < 4; i++) {
        const ry = y + h * 0.12 + i * (h * 0.2);
        fillRR(ctx, x + 2, ry, 16, 16, 999, '#dbeafe');
        bar(x + 28, ry + 4, (w - 40) * [0.8, 0.64, 0.72, 0.58][i], 8);
      }
      break;

    case 'card': {
      const th = h * 0.56;
      fillRR(ctx, x, y, w, th, 12, '#f8fafc');
      ctx.strokeStyle = G; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + th);
      ctx.moveTo(x + w, y); ctx.lineTo(x, y + th); ctx.stroke();
      bar(x + 14, y + th + 16, w * 0.55, 10, D);
      bar(x + 14, y + th + 36, w * 0.9, 8);
      bar(x + 14, y + th + 52, w * 0.66, 8);
      break;
    }

    case 'cardgrid': {
      const gap = 18, cw = (w - gap * 2) / 3;
      for (let i = 0; i < 3; i++) {
        const bx = x + i * (cw + gap);
        fillRR(ctx, bx, y, cw, h, 10, '#fff');
        ctx.strokeStyle = G; ctx.lineWidth = 1; rr(ctx, bx, y, cw, h, 10); ctx.stroke();
        const th = h * 0.56;
        ctx.save(); ctx.beginPath(); ctx.rect(bx, y, cw, th); ctx.clip();
        fillRR(ctx, bx, y, cw, th, 0, '#f8fafc');
        ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + cw, y + th);
        ctx.moveTo(bx + cw, y); ctx.lineTo(bx, y + th); ctx.stroke();
        ctx.restore();
        bar(bx + 10, y + th + 12, cw * 0.6, 9, D);
        bar(bx + 10, y + th + 28, cw * 0.82, 7);
      }
      break;
    }

    case 'input':
      bar(x, y + 2, w * 0.42, 8, D);
      ctx.strokeStyle = D; ctx.lineWidth = 1; rr(ctx, x, y + 20, w, h - 20, 8); ctx.stroke();
      break;

    case 'textarea':
      bar(x, y + 2, w * 0.42, 8, D);
      ctx.strokeStyle = D; ctx.lineWidth = 1; rr(ctx, x, y + 20, w, h - 20, 8); ctx.stroke();
      bar(x + 12, y + 34, w * 0.8, 8); bar(x + 12, y + 50, w * 0.62, 8);
      break;

    case 'select':
      bar(x, y + 2, w * 0.42, 8, D);
      ctx.strokeStyle = D; ctx.lineWidth = 1; rr(ctx, x, y + 20, w, h - 20, 8); ctx.stroke();
      bar(x + 12, y + 32, w * 0.4, 8);
      ctx.fillStyle = '#94a3b8'; ctx.beginPath();
      ctx.moveTo(x + w - 26, y + h / 2 + 12); ctx.lineTo(x + w - 16, y + h / 2 + 12);
      ctx.lineTo(x + w - 21, y + h / 2 + 19); ctx.fill();
      break;

    case 'checkbox':
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
      rr(ctx, x, cy - 9, 18, 18, 4); ctx.stroke();
      bar(x + 28, cy - 4, (w - 28) * 0.7, 8);
      break;

    case 'form': {
      const p = 20;
      bar(x + p, y + p, w * 0.46, 12, D);
      bar(x + p, y + p + 24, w * 0.7, 8);
      const fy = y + p + 48;
      [0, 1].forEach((i) => {
        ctx.strokeStyle = D; ctx.lineWidth = 1;
        rr(ctx, x + p, fy + i * 48, w - p * 2, 38, 8); ctx.stroke();
      });
      ctx.strokeStyle = D; rr(ctx, x + p, fy + 104, w - p * 2, h - (fy - y) - 164, 8); ctx.stroke();
      fillRR(ctx, x + p, y + h - p - 38, w - p * 2, 38, 8, '#0f172a');
      break;
    }

    case 'table': {
      const rows = 4, rh = h / rows;
      fillRR(ctx, x, y, w, rh, 10, '#f8fafc');
      for (let i = 1; i < rows; i++) fillRR(ctx, x, y + i * rh, w, 1, 0, '#eef2f7');
      for (let i = 0; i < rows; i++) {
        for (let c = 0; c < 4; c++) {
          bar(x + 14 + c * (w - 28) / 4, y + i * rh + rh / 2 - 4, ((w - 28) / 4) * 0.55, 8, i === 0 ? D : G);
        }
      }
      break;
    }

    case 'chart': {
      const vals = [46, 72, 58, 90, 66, 82];
      const baseY = y + h - 22, top = y + 20;
      const bw = (w - 36 - 12 * 5) / 6;
      vals.forEach((v, i) => {
        const bh = (baseY - top) * v / 100;
        fillRR(ctx, x + 18 + i * (bw + 12), baseY - bh, bw, bh, 4, i % 2 ? '#a5b4fc' : '#c7d2fe');
      });
      fillRR(ctx, x + 18, baseY, w - 36, 1.5, 0, G);
      break;
    }

    case 'map': {
      ctx.strokeStyle = 'rgba(100,116,139,.16)'; ctx.lineWidth = 1;
      for (let gx = x; gx < x + w; gx += 26) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
      for (let gy = y; gy < y + h; gy += 26) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
      ctx.save(); ctx.translate(cx, y + h * 0.46); ctx.rotate(-Math.PI / 4);
      fillRR(ctx, -10, -10, 20, 20, 10, '#6366f1');
      ctx.restore();
      break;
    }

    case 'icon':
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * 0.26, 0, Math.PI * 2); ctx.stroke();
      break;

    case 'avatar':
      fillRR(ctx, cx - w * 0.17, y + h * 0.24, w * 0.34, h * 0.34, 999, '#94a3b8');
      fillRR(ctx, cx - w * 0.31, y + h * 0.62, w * 0.62, h * 0.4, 999, '#94a3b8');
      break;
  }
  ctx.restore();
}
