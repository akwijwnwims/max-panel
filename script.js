/* MAX PANEL — painel visual demonstrativo.
   Nenhuma opção interage com jogos, memória, rede ou outros aplicativos.
   Tudo aqui altera apenas a aparência desta página. */
(() => {
  'use strict';

  const KEY = 'maxpanel:v1';
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;

  /* ---------- ícones ---------- */
  const ico = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    aim: ico('<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),
    esp: ico('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>'),
    mira: ico('<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'),
    prec: ico('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>'),
    visual: ico('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    cfg: ico('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>')
  };

  const SWATCHES = [['Vermelho', '#e0272b'], ['Branco', '#f1f2f3'], ['Cinza', '#9aa1a9'], ['Amarelo', '#f2c230']];
  const ACCENTS = ['vermelho', 'cinza', 'branco'];

  /* ---------- definição das abas e opções ---------- */
  const TABS = [
    {
      id: 'aimbot', name: 'AIMBOT', short: 'AIMBOT', icon: 'aim',
      desc: 'Opções de assistência de mira. Apenas visual.',
      items: [
        { t: 'toggle', id: 'aim_on', label: 'Aimbot', desc: 'Liga o módulo principal', def: false },
        { t: 'toggle', id: 'aim_down', label: 'Ignorar alvos caídos', desc: 'Pula inimigos derrubados', def: true },
        { t: 'toggle', id: 'aim_vis', label: 'Só alvos visíveis', desc: 'Ignora alvos atrás de obstáculos', def: false },
        { t: 'slider', id: 'aim_smooth', label: 'Suavidade', min: 0, max: 100, step: 1, def: 40, unit: '%' },
        { t: 'slider', id: 'aim_fov', label: 'Campo de visão (FOV)', min: 10, max: 360, step: 5, def: 90, unit: '°' },
        { t: 'slider', id: 'aim_range', label: 'Alcance', min: 10, max: 300, step: 5, def: 120, unit: ' m' },
        { t: 'seg', id: 'aim_target', label: 'Alvo preferido', opts: ['Cabeça', 'Peito', 'Próximo'], def: 0 },
        { t: 'bulk' }
      ]
    },
    {
      id: 'esp', name: 'ESP', short: 'ESP', icon: 'esp',
      desc: 'Marcações visuais sobre a tela. Apenas visual.',
      items: [
        { t: 'toggle', id: 'esp_on', label: 'ESP', desc: 'Liga as marcações', def: false },
        { t: 'toggle', id: 'esp_box', label: 'Caixas', desc: 'Contorno ao redor dos alvos', def: false },
        { t: 'toggle', id: 'esp_line', label: 'Linhas', desc: 'Linha do centro até o alvo', def: false },
        { t: 'toggle', id: 'esp_name', label: 'Nome', desc: 'Mostra o nome acima do alvo', def: true },
        { t: 'toggle', id: 'esp_hp', label: 'Barra de vida', desc: 'Barra lateral de vida', def: false },
        { t: 'toggle', id: 'esp_dist', label: 'Distância', desc: 'Distância em metros', def: true },
        { t: 'slider', id: 'esp_thick', label: 'Espessura', min: 1, max: 6, step: 1, def: 2, unit: ' px' },
        { t: 'slider', id: 'esp_range', label: 'Alcance', min: 50, max: 400, step: 10, def: 200, unit: ' m' },
        { t: 'slider', id: 'esp_alpha', label: 'Opacidade', min: 20, max: 100, step: 5, def: 80, unit: '%' },
        { t: 'seg', id: 'esp_style', label: 'Estilo da caixa', opts: ['Completa', 'Cantos', 'Preenchida'], def: 0 },
        { t: 'bulk' }
      ]
    },
    {
      id: 'mira', name: 'MIRA', short: 'MIRA', icon: 'mira',
      desc: 'Monte a mira e veja o resultado na hora.',
      items: [
        { t: 'preview' },
        { t: 'toggle', id: 'mira_on', label: 'Mira personalizada', desc: 'Usa o desenho abaixo', def: true },
        { t: 'toggle', id: 'mira_dot', label: 'Ponto central', desc: 'Pequeno ponto no meio da mira', def: true },
        { t: 'toggle', id: 'mira_hide', label: 'Ocultar ao atirar', desc: 'Esconde a mira durante o disparo', def: false },
        { t: 'slider', id: 'mira_size', label: 'Tamanho', min: 8, max: 40, step: 1, def: 22, unit: ' px' },
        { t: 'slider', id: 'mira_thick', label: 'Espessura', min: 1, max: 6, step: 1, def: 2, unit: ' px' },
        { t: 'slider', id: 'mira_gap', label: 'Espaço central', min: 0, max: 16, step: 1, def: 5, unit: ' px' },
        { t: 'slider', id: 'mira_alpha', label: 'Opacidade', min: 20, max: 100, step: 5, def: 90, unit: '%' },
        { t: 'seg', id: 'mira_shape', label: 'Formato', opts: ['Cruz', 'Círculo', 'Ponto'], def: 0 },
        { t: 'swatch', id: 'mira_color', label: 'Cor', def: 0 },
        { t: 'bulk' }
      ]
    },
    {
      id: 'precisao', name: 'PRECISÃO', short: 'PRECISÃO', icon: 'prec',
      desc: 'Ajustes finos de resposta. Apenas visual.',
      items: [
        { t: 'toggle', id: 'prec_on', label: 'Precisão alta', desc: 'Modo de ajuste fino', def: false },
        { t: 'toggle', id: 'prec_recoil', label: 'Compensar recuo', desc: 'Equilibra o movimento da mira', def: false },
        { t: 'toggle', id: 'prec_stab', label: 'Estabilizar mira', desc: 'Reduz tremor ao mirar', def: false },
        { t: 'toggle', id: 'prec_snap', label: 'Ajuste rápido', desc: 'Resposta mais curta', def: false },
        { t: 'slider', id: 'prec_recoil_v', label: 'Nível de recuo', min: 0, max: 100, step: 1, def: 50, unit: '%' },
        { t: 'slider', id: 'prec_sens', label: 'Sensibilidade', min: 1, max: 100, step: 1, def: 55, unit: '' },
        { t: 'slider', id: 'prec_speed', label: 'Velocidade de resposta', min: 1, max: 10, step: 1, def: 5, unit: '' },
        { t: 'calib' },
        { t: 'bulk' }
      ]
    },
    {
      id: 'visual', name: 'VISUAL', short: 'VISUAL', icon: 'visual',
      desc: 'Aparência do painel e da tela. Tudo funciona aqui.',
      items: [
        { t: 'toggle', id: 'vis_fps', label: 'Contador de FPS', desc: 'Mede os quadros desta página', def: true },
        { t: 'toggle', id: 'vis_clock', label: 'Relógio na tela', desc: 'Hora atual no canto', def: false },
        { t: 'toggle', id: 'vis_grid', label: 'Grade de fundo', desc: 'Linhas discretas atrás do painel', def: true },
        { t: 'slider', id: 'vis_bright', label: 'Brilho do painel', min: 70, max: 130, step: 1, def: 100, unit: '%' },
        { t: 'slider', id: 'vis_contrast', label: 'Contraste do painel', min: 70, max: 130, step: 1, def: 100, unit: '%' },
        { t: 'seg', id: 'vis_accent', label: 'Cor de destaque', opts: ['Vermelho', 'Cinza', 'Branco'], def: 0 },
        { t: 'bulk' }
      ]
    },
    {
      id: 'config', name: 'CONFIGURAÇÕES', short: 'CONFIG.', icon: 'cfg', count: false,
      desc: 'Preferências do painel.',
      items: [
        { t: 'toggle', id: 'cfg_auto', label: 'Salvar automaticamente', desc: 'Guarda as mudanças neste navegador', def: true },
        { t: 'toggle', id: 'cfg_haptic', label: 'Vibração ao tocar', desc: 'Em aparelhos compatíveis', def: true },
        { t: 'toggle', id: 'cfg_anim', label: 'Animações', desc: 'Transições suaves nos controles', def: true },
        { t: 'slider', id: 'cfg_alpha', label: 'Opacidade do painel', min: 60, max: 100, step: 1, def: 100, unit: '%' },
        { t: 'save' },
        { t: 'reset' },
        { t: 'note', text: 'As preferências ficam salvas só neste navegador (LocalStorage). Nada é enviado a servidores.' },
        { t: 'note', text: 'O MAX PANEL é uma demonstração visual. Ele não se conecta a jogos, não lê dados e não altera nenhum aplicativo.' }
      ]
    }
  ];

  const LIST_TYPES = new Set(['toggle', 'slider', 'seg', 'swatch']);
  const ACTION_TYPES = new Set(['bulk', 'calib', 'save', 'reset']);
  const ALL = TABS.flatMap((t) => t.items.filter((i) => i.id));
  const defaults = () => Object.fromEntries(ALL.map((i) => [i.id, i.def]));

  /* ---------- estado e armazenamento ---------- */
  let storageOk = true;

  function load() {
    const st = { v: defaults(), tab: TABS[0].id, x: null, y: null, min: false };
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { storageOk = false; }
    if (!raw) return st;
    try {
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return st;
      const v = d.v || {};
      for (const it of ALL) {
        const val = v[it.id];
        if (it.t === 'toggle' && typeof val === 'boolean') st.v[it.id] = val;
        else if (it.t === 'slider' && typeof val === 'number' && isFinite(val)) st.v[it.id] = Math.min(it.max, Math.max(it.min, val));
        else if (it.t === 'seg' && Number.isInteger(val) && val >= 0 && val < it.opts.length) st.v[it.id] = val;
        else if (it.t === 'swatch' && Number.isInteger(val) && val >= 0 && val < SWATCHES.length) st.v[it.id] = val;
      }
      if (TABS.some((t) => t.id === d.tab)) st.tab = d.tab;
      if (Number.isFinite(d.x) && Number.isFinite(d.y)) { st.x = d.x; st.y = d.y; }
      st.min = d.min === true;
    } catch (e) { /* dados inválidos: usa o padrão */ }
    return st;
  }

  const S = load();

  let saveTimer = 0;
  let pending = false;
  function persist() {
    pending = false;
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: S.v, tab: S.tab, x: S.x, y: S.y, min: S.min }));
    } catch (e) {
      if (storageOk) { storageOk = false; toast('Este navegador bloqueou o salvamento.'); }
    }
  }
  function save(force = false) {
    if (!S.v.cfg_auto && !force) return;
    pending = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, force ? 0 : 150);
  }
  // grava na hora se a página for fechada, recarregada ou for para segundo plano
  const flush = () => { if (pending) { clearTimeout(saveTimer); persist(); } };
  addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  /* ---------- elementos ---------- */
  const panel = $('#panel'), bar = $('#bar'), rail = $('#rail'), content = $('#content');
  const bodyEl = $('#body'), footEl = $('#foot');
  const statusEl = $('#status'), statusText = $('#statusText');
  const btnMin = $('#btnMin'), btnClose = $('#btnClose'), btnSettings = $('#btnSettings');
  const fab = $('#fab'), toastEl = $('#toast'), probe = $('#probe');
  const hudFps = $('#hudFps'), hudClock = $('#hudClock');

  /* ---------- avisos e vibração ---------- */
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
  }
  function buzz() {
    if (S.v.cfg_haptic && typeof navigator.vibrate === 'function') navigator.vibrate(8);
  }

  /* ---------- FPS e relógio (da própria página) ---------- */
  let fpsRaf = 0, fpsFrames = 0, fpsLast = 0;
  function fpsLoop(t) {
    fpsFrames++;
    if (t - fpsLast >= 500) {
      hudFps.innerHTML = `${Math.round((fpsFrames * 1000) / (t - fpsLast))} <b>FPS</b>`;
      fpsFrames = 0;
      fpsLast = t;
    }
    fpsRaf = requestAnimationFrame(fpsLoop);
  }
  function startFps() {
    if (fpsRaf) return;
    fpsFrames = 0;
    fpsLast = performance.now();
    fpsRaf = requestAnimationFrame(fpsLoop);
  }
  function stopFps() { cancelAnimationFrame(fpsRaf); fpsRaf = 0; }

  let clockTimer = 0;
  const tick = () => { hudClock.textContent = new Date().toLocaleTimeString('pt-BR'); };
  function startClock() { if (clockTimer) return; tick(); clockTimer = setInterval(tick, 1000); }
  function stopClock() { clearInterval(clockTimer); clockTimer = 0; }

  /* ---------- efeitos globais ---------- */
  function applyAll() {
    const v = S.v;
    root.dataset.accent = ACCENTS[v.vis_accent] || 'vermelho';
    root.style.setProperty('--alpha', v.cfg_alpha / 100);
    root.style.setProperty('--br', v.vis_bright / 100);
    root.style.setProperty('--ct', v.vis_contrast / 100);
    root.classList.toggle('no-anim', !v.cfg_anim);
    root.classList.toggle('no-grid', !v.vis_grid);
    hudFps.hidden = !v.vis_fps;
    hudClock.hidden = !v.vis_clock;
    if (v.vis_fps) startFps(); else stopFps();
    if (v.vis_clock) startClock(); else stopClock();
  }

  /* ---------- status e selos ---------- */
  const countedTabs = TABS.filter((t) => t.count !== false);
  const activeIn = (tab) => tab.items.filter((i) => i.t === 'toggle' && S.v[i.id]).length;

  function updateStatus() {
    let total = 0;
    for (const tab of countedTabs) {
      const n = activeIn(tab);
      total += n;
      const badge = $(`#tab-${tab.id} .badge`);
      if (badge) { badge.textContent = n; badge.classList.toggle('show', n > 0); }
    }
    statusEl.classList.toggle('on', total > 0);
    statusText.textContent = total > 0 ? `${total} ${total === 1 ? 'ativa' : 'ativas'}` : 'Em espera';
    statusEl.title = statusText.textContent;
  }

  /* ---------- pré-visualização da mira ---------- */
  function previewSVG() {
    const v = S.v;
    const size = v.mira_size, th = v.mira_thick, gap = v.mira_gap;
    const col = SWATCHES[v.mira_color][1];
    let g = '';
    if (v.mira_shape === 0) {
      const a = gap, b = Math.min(48, gap + size);
      g += `<path d="M0 ${-a}V${-b}M0 ${a}V${b}M${-a} 0H${-b}M${a} 0H${b}"/>`;
    } else if (v.mira_shape === 1) {
      g += `<circle r="${Math.max(6, Math.min(46, size))}"/>`;
    } else {
      g += `<circle r="${th + size / 5}" fill="${col}" stroke="none"/>`;
    }
    if (v.mira_dot && v.mira_shape !== 2) g += `<circle r="${th * 0.7 + 0.6}" fill="${col}" stroke="none"/>`;
    return `<svg viewBox="-50 -50 100 100" aria-hidden="true"><g opacity="${v.mira_alpha / 100}" stroke="${col}" stroke-width="${th}" fill="none">${g}</g></svg>`;
  }

  function previewHTML() {
    return `<div class="preview${S.v.mira_on ? '' : ' off'}" id="preview"><span class="tag">${S.v.mira_on ? 'Pré-visualização' : 'Mira desativada'}</span>${previewSVG()}</div>`;
  }

  function updatePreview() {
    const el = $('#preview');
    if (!el) return;
    el.classList.toggle('off', !S.v.mira_on);
    el.innerHTML = `<span class="tag">${S.v.mira_on ? 'Pré-visualização' : 'Mira desativada'}</span>${previewSVG()}`;
  }

  /* ---------- renderização ---------- */
  const pct = (it, v) => ((v - it.min) / (it.max - it.min)) * 100;

  function itemHTML(it) {
    const v = S.v[it.id];
    switch (it.t) {
      case 'toggle':
        return `<div class="row${v ? ' on' : ''}" data-id="${it.id}" data-kind="toggle">
          <div class="row-main">
            <div class="txt"><div class="label">${it.label}</div><div class="desc">${it.desc}</div></div>
            <span class="state">${v ? 'ON' : 'OFF'}</span>
            <button class="switch" type="button" role="switch" aria-checked="${v}" aria-label="${it.label}"></button>
          </div></div>`;
      case 'slider':
        return `<div class="row" data-id="${it.id}" data-kind="slider">
          <div class="slider-top"><label class="label" for="r-${it.id}">${it.label}</label><output class="val" id="o-${it.id}">${v}${it.unit}</output></div>
          <input type="range" id="r-${it.id}" min="${it.min}" max="${it.max}" step="${it.step}" value="${v}" style="--p:${pct(it, v)}%"></div>`;
      case 'seg':
        return `<div class="row" data-id="${it.id}" data-kind="seg">
          <div class="label">${it.label}</div>
          <div class="seg" role="group" aria-label="${it.label}">${it.opts.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === v}">${o}</button>`).join('')}</div></div>`;
      case 'swatch':
        return `<div class="row" data-id="${it.id}" data-kind="swatch">
          <div class="label">${it.label}</div>
          <div class="swatches" role="group" aria-label="${it.label}">${SWATCHES.map(([n, c], i) => `<button type="button" class="sw" style="--c:${c}" data-i="${i}" aria-label="${n}" aria-pressed="${i === v}"></button>`).join('')}</div></div>`;
      default:
        return '';
    }
  }

  function actionHTML(it) {
    switch (it.t) {
      case 'bulk':
        return `<button class="btn" type="button" data-action="all-on">Ativar tudo</button><button class="btn" type="button" data-action="all-off">Desativar tudo</button>`;
      case 'calib':
        return `<button class="btn primary wide" type="button" data-action="calibrate"><span class="fill"></span><span class="t">Calibrar</span></button>`;
      case 'save':
        return `<button class="btn wide" type="button" data-action="save"><span class="t">Salvar agora</span></button>`;
      case 'reset':
        return `<button class="btn danger wide" type="button" data-action="reset"><span class="t">Restaurar configurações</span></button>`;
      default:
        return '';
    }
  }

  function renderRail() {
    rail.innerHTML = TABS.map((t) =>
      `<button class="tab" type="button" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-selected="false" aria-controls="content" aria-label="${t.name}" tabindex="-1">${ICONS[t.icon]}<span>${t.short}</span><i class="badge" aria-hidden="true"></i></button>`
    ).join('');
  }

  function syncRail() {
    rail.querySelectorAll('.tab').forEach((b) => {
      const on = b.dataset.tab === S.tab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    btnSettings.classList.toggle('active', S.tab === 'config');
    content.setAttribute('aria-labelledby', `tab-${S.tab}`);
  }

  function renderView() {
    const tab = TABS.find((t) => t.id === S.tab);
    const hasPreview = tab.items.some((i) => i.t === 'preview');
    const list = tab.items.filter((i) => LIST_TYPES.has(i.t)).map(itemHTML).join('');
    const acts = tab.items.filter((i) => ACTION_TYPES.has(i.t)).map(actionHTML).join('');
    const notes = tab.items.filter((i) => i.t === 'note').map((i) => `<p class="note">${i.text}</p>`).join('');
    content.innerHTML =
      `<div class="view"><div class="head"><h2>${tab.name}</h2><p>${tab.desc}</p></div>` +
      (hasPreview ? previewHTML() : '') +
      `<div class="list">${list}</div>` +
      (acts ? `<div class="actions">${acts}</div>` : '') +
      notes + `</div>`;
  }

  function setTab(id, focus = false) {
    if (!TABS.some((t) => t.id === id)) return;
    S.tab = id;
    syncRail();
    renderView();
    content.scrollTop = 0;
    if (focus) $(`#tab-${id}`).focus();
    save();
  }

  /* ---------- alterações de valores ---------- */
  function afterChange(id) {
    applyAll();
    updateStatus();
    if (id.startsWith('mira_')) updatePreview();
    if (id === 'cfg_auto') save(true); else save();
  }

  function syncToggleRow(row) {
    const on = !!S.v[row.dataset.id];
    row.classList.toggle('on', on);
    row.querySelector('.state').textContent = on ? 'ON' : 'OFF';
    row.querySelector('.switch').setAttribute('aria-checked', String(on));
  }

  function setToggle(id, val) {
    S.v[id] = val;
    const row = content.querySelector(`.row[data-id="${id}"]`);
    if (row) syncToggleRow(row);
    afterChange(id);
  }

  /* ---------- botões de ação ---------- */
  let resetTimer = 0;

  function resetAll(btn) {
    S.v = defaults();
    S.tab = TABS[0].id;
    S.min = false;
    S.x = S.y = null;
    clearTimeout(resetTimer);
    setMin(false, true);
    placePanel();
    syncRail();
    renderView();
    applyAll();
    updateStatus();
    persist();
    toast('Configurações restauradas');
  }

  function runAction(btn) {
    const action = btn.dataset.action;
    const tab = TABS.find((t) => t.id === S.tab);
    buzz();

    if (action === 'all-on' || action === 'all-off') {
      const on = action === 'all-on';
      tab.items.filter((i) => i.t === 'toggle').forEach((i) => { S.v[i.id] = on; });
      content.querySelectorAll('.row[data-kind="toggle"]').forEach(syncToggleRow);
      afterChange(tab.id === 'mira' ? 'mira_' : 'bulk');
      toast(on ? 'Todas as opções ativadas' : 'Todas as opções desativadas');
    } else if (action === 'save') {
      save(true);
      toast(storageOk ? 'Preferências salvas' : 'Este navegador bloqueou o salvamento.');
    } else if (action === 'reset') {
      if (btn.classList.contains('confirm')) {
        resetAll(btn);
      } else {
        btn.classList.add('confirm');
        btn.querySelector('.t').textContent = 'Toque de novo para confirmar';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('confirm');
          const t = btn.querySelector('.t');
          if (t) t.textContent = 'Restaurar configurações';
        }, 3000);
      }
    } else if (action === 'calibrate') {
      const fill = btn.querySelector('.fill');
      const label = btn.querySelector('.t');
      btn.disabled = true;
      label.textContent = 'Calibrando...';
      fill.style.transition = 'transform 1.8s linear';
      requestAnimationFrame(() => { fill.style.transform = 'scaleX(1)'; });
      setTimeout(() => {
        label.textContent = 'Calibrado';
        toast('Calibração concluída (simulação)');
        setTimeout(() => {
          fill.style.transition = 'none';
          fill.style.transform = 'scaleX(0)';
          label.textContent = 'Calibrar';
          btn.disabled = false;
        }, 1200);
      }, 1800);
    }
  }

  /* ---------- eventos do conteúdo ---------- */
  content.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) { runAction(actionBtn); return; }

    const main = e.target.closest('.row[data-kind="toggle"] .row-main');
    if (main) {
      const id = main.parentElement.dataset.id;
      setToggle(id, !S.v[id]);
      buzz();
      return;
    }

    const opt = e.target.closest('.seg button, .swatches button');
    if (opt) {
      const row = opt.closest('.row');
      S.v[row.dataset.id] = Number(opt.dataset.i);
      row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === opt)));
      buzz();
      afterChange(row.dataset.id);
    }
  });

  content.addEventListener('input', (e) => {
    const input = e.target;
    if (!input.matches('input[type="range"]')) return;
    const row = input.closest('.row');
    const id = row.dataset.id;
    const it = ALL.find((i) => i.id === id);
    const val = Number(input.value);
    S.v[id] = val;
    input.style.setProperty('--p', `${pct(it, val)}%`);
    $(`#o-${id}`).textContent = `${val}${it.unit}`;
    afterChange(id);
  });

  content.addEventListener('change', (e) => { if (e.target.matches('input[type="range"]')) buzz(); });

  rail.addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (!b) return;
    buzz();
    setTab(b.dataset.tab);
  });

  rail.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const i = TABS.findIndex((t) => t.id === S.tab);
    const n = (i + (e.key === 'ArrowDown' ? 1 : TABS.length - 1)) % TABS.length;
    setTab(TABS[n].id, true);
  });

  /* ---------- posição e arrasto ---------- */
  const insets = () => {
    const cs = getComputedStyle(probe);
    return {
      t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0,
      b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0
    };
  };
  const panelW = (n) => Math.min(innerWidth - 16 - n.l - n.r, 440);
  const panelH = (n) => (S.min ? 52 : Math.min(innerHeight - 16 - n.t - n.b, 620));

  function clampPos(x, y) {
    const n = insets();
    const minX = 8 + n.l, minY = 8 + n.t;
    const maxX = Math.max(minX, innerWidth - panelW(n) - 8 - n.r);
    const maxY = Math.max(minY, innerHeight - panelH(n) - 8 - n.b);
    return [Math.min(Math.max(x, minX), maxX), Math.min(Math.max(y, minY), maxY)];
  }

  function setPos(x, y) {
    [S.x, S.y] = clampPos(x, y);
    panel.style.left = `${S.x}px`;
    panel.style.top = `${S.y}px`;
  }

  function placePanel() {
    if (S.x == null || S.y == null) {
      const n = insets();
      setPos((innerWidth - panelW(n)) / 2, (innerHeight - panelH(n)) / 2);
    } else {
      setPos(S.x, S.y);
    }
  }

  let drag = null;
  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { id: e.pointerId, dx: e.clientX - S.x, dy: e.clientY - S.y };
    bar.setPointerCapture(e.pointerId);
    panel.classList.add('dragging');
  });
  bar.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    setPos(e.clientX - drag.dx, e.clientY - drag.dy);
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    panel.classList.remove('dragging');
    save();
  };
  bar.addEventListener('pointerup', endDrag);
  bar.addEventListener('pointercancel', endDrag);

  addEventListener('resize', () => setPos(S.x, S.y));

  /* ---------- minimizar, fechar, reabrir ---------- */
  function setMin(m, silent = false) {
    S.min = m;
    panel.classList.toggle('min', m);
    bodyEl.inert = m;
    footEl.inert = m;
    btnMin.setAttribute('aria-label', m ? 'Expandir painel' : 'Minimizar painel');
    btnMin.setAttribute('aria-expanded', String(!m));
    if (S.x != null) setPos(S.x, S.y);
    if (!silent) save();
  }

  function setClosed(c) {
    panel.classList.toggle('closed', c);
    panel.inert = c;
    fab.classList.toggle('show', c);
    if (c) fab.focus({ preventScroll: true }); else btnClose.focus({ preventScroll: true });
  }

  btnMin.addEventListener('click', () => { buzz(); setMin(!S.min); });
  btnClose.addEventListener('click', () => { buzz(); setClosed(true); });
  fab.addEventListener('click', () => { buzz(); setClosed(false); });
  btnSettings.addEventListener('click', () => {
    buzz();
    if (S.min) setMin(false);
    setTab('config');
  });

  /* ---------- início ---------- */
  renderRail();
  syncRail();
  renderView();
  applyAll();
  updateStatus();
  setMin(S.min, true);
  placePanel();
  if (!storageOk) toast('Este navegador bloqueou o salvamento.');
})();
