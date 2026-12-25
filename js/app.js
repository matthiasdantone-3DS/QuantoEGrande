(function () {
  'use strict';

  var ITEMS = window.ITEMS;
  var CATEGORIES = window.CATEGORIES;
  var SHAPES = window.SHAPES;
  var PERSON = window.PERSON;

  var MAX = 8;
  var LABEL_H = 72;
  var TOP_PAD = 18;
  var MIN_LEN = 10;     // px minimi sull'asse della misura (altezza o lunghezza)
  var MIN_THICK = 8;    // px minimi sull'altro asse
  var PERSON_MIN = 24;  // px minimi per la persona di riferimento
  var DEFAULT_SEL = ['burj', 'eiffel', 'titanic', 'liberta'];

  var byId = {};
  ITEMS.forEach(function (it) { byId[it.id] = it; });
  var catById = {};
  CATEGORIES.forEach(function (c) { catById[c.id] = c; });

  var numFmt = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
  function fmt(n) { return numFmt.format(n); }

  var state = {
    selected: [],
    search: '',
    cat: 'all'
  };

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage');
  var stageInner = $('stageInner');
  var ruler = $('ruler');
  var selectedList = $('selectedList');
  var picker = $('picker');
  var pickerEmpty = $('pickerEmpty');
  var searchInput = $('search');
  var catsEl = $('cats');
  var scaleInfo = $('scaleInfo');
  var selCount = $('selCount');
  var toastEl = $('toast');
  var modal = $('modal');
  var modalBox = $('modalBox');
  var toastTimer = null;
  var lastFocus = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function svgFor(shapeKey, color) {
    var sh = SHAPES[shapeKey] || SHAPES.person;
    return '<svg data-fit="1" viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor" aria-hidden="true" style="color:' +
      color + ';width:100%;height:100%">' + sh.body + '</svg>';
  }

  // Adatta il viewBox al disegno, così la sagoma riempie tutto il riquadro
  // e la larghezza a schermo rispetta l'aspect reale della cosa.
  function fitSvgs(root) {
    var nodes = root && root.querySelectorAll ? root.querySelectorAll('svg[data-fit]') : [];
    Array.prototype.forEach.call(nodes, function (svg) {
      if (svg.getAttribute('data-fitted')) return;
      try {
        if (typeof svg.getBBox !== 'function') return;
        var b = svg.getBBox();
        if (b && b.width > 0 && b.height > 0) {
          svg.setAttribute('viewBox', b.x + ' ' + b.y + ' ' + b.width + ' ' + b.height);
          svg.setAttribute('data-fitted', '1');
        }
      } catch (e) { /* in ambienti senza layout si tiene il riquadro 0..100 */ }
    });
  }

  function colorOf(item) {
    var c = catById[item.cat];
    return c ? c.color : '#7aa2ff';
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- Stage ---------- */

  function ensureGround() {
    if (!stage.querySelector('.ground')) {
      var g = document.createElement('div');
      g.className = 'ground';
      stage.appendChild(g);
    }
  }

  function renderStage() {
    ensureGround();
    stageInner.innerHTML = '';
    ruler.innerHTML = '';

    var list = state.selected.map(function (id) { return byId[id]; }).filter(Boolean);

    if (list.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'stage-empty';
      empty.innerHTML = '<strong>Il palco è vuoto.</strong><br>Aggiungi almeno due cose qui sotto per vederle alla stessa scala.';
      stageInner.appendChild(empty);
      scaleInfo.textContent = 'Scegli due o più cose';
      return;
    }

    var maxM = PERSON.altezza;
    list.forEach(function (it) { if (it.m > maxM) maxM = it.m; });

    var drawH = Math.max(120, stage.clientHeight - TOP_PAD - LABEL_H);
    var scale = drawH / maxM;

    // righello verticale
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      var tick = document.createElement('div');
      tick.className = 'tick';
      tick.style.bottom = (f * 100) + '%';
      if (f < 1) {
        var sp = document.createElement('span');
        sp.textContent = fmt(maxM * f) + ' m';
        tick.appendChild(sp);
      }
      ruler.appendChild(tick);
    });

    var pxPerMeter = 1 / scale;
    scaleInfo.textContent = 'Scala: 1 pixel = ' + pxPerMeter.toPrecision(2) + ' m · massimo ' + fmt(maxM) + ' m';

    list.forEach(function (it, idx) {
      var col = document.createElement('div');
      col.className = 'col';
      col.dataset.id = it.id;
      col.style.animationDelay = Math.min(idx * 35, 280) + 'ms';

      var sh = SHAPES[it.shape] || SHAPES.person;
      var w, h;
      if (it.orient === 'v') {
        h = Math.max(it.m * scale, MIN_LEN);
        w = Math.max(h * sh.aspect, MIN_THICK);
      } else {
        w = Math.max(it.m * scale, MIN_LEN);
        h = Math.max(w / sh.aspect, MIN_THICK);
      }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'item';
      btn.title = 'Apri la scheda di ' + it.nome;
      btn.setAttribute('aria-label', 'Scheda di ' + it.nome + ', ' + fmt(it.m) + ' metri');
      btn.style.width = w.toFixed(2) + 'px';
      btn.style.height = h.toFixed(2) + 'px';
      btn.innerHTML = svgFor(it.shape, colorOf(it));
      btn.addEventListener('click', function () { openCard(it.id); });

      var lab = document.createElement('div');
      lab.className = 'label';
      lab.innerHTML = '<strong>' + esc(it.nome) + '</strong><span class="measure">' +
        fmt(it.m) + ' m</span><span>' + esc(it.misura) + '</span>';

      col.appendChild(btn);
      col.appendChild(lab);
      stageInner.appendChild(col);
    });

    // persona di riferimento, sempre presente
    var pCol = document.createElement('div');
    pCol.className = 'col person-col';
    var pSh = SHAPES.person;
    var ph = Math.max(PERSON.altezza * scale, PERSON_MIN);
    var pw = Math.max(ph * pSh.aspect, MIN_THICK);
    var pArt = document.createElement('div');
    pArt.className = 'item person';
    pArt.style.width = pw.toFixed(2) + 'px';
    pArt.style.height = ph.toFixed(2) + 'px';
    pArt.style.lineHeight = '0';
    pArt.innerHTML = svgFor('person', '#ffd166');
    var pLab = document.createElement('div');
    pLab.className = 'label';
    pLab.innerHTML = '<strong>Persona</strong><span class="measure person-tag">1,75 m</span><span>Riferimento</span>';
    pCol.appendChild(pArt);
    pCol.appendChild(pLab);
    stageInner.appendChild(pCol);

    fitSvgs(stageInner);
  }

  /* ---------- Selected list ---------- */

  function renderSelected() {
    selCount.textContent = state.selected.length;
    selectedList.innerHTML = '';

    if (state.selected.length === 0) {
      var p = document.createElement('p');
      p.className = 'selected-empty';
      p.textContent = 'Nessun elemento scelto. Cerca qualcosa nel riquadro qui a fianco.';
      selectedList.appendChild(p);
      return;
    }

    var n = state.selected.length;
    state.selected.forEach(function (id, idx) {
      var it = byId[id];
      var row = document.createElement('div');
      row.className = 'sel-row';
      row.innerHTML =
        '<span class="swatch" style="background:' + colorOf(it) + '"></span>' +
        '<button type="button" class="sel-name" data-act="card" title="Apri la scheda">' + esc(it.nome) +
        '<small>' + fmt(it.m) + ' m · ' + esc(it.misura) + '</small></button>' +
        '<input type="range" min="1" max="' + n + '" value="' + (idx + 1) + '" step="1" aria-label="Posizione di ' + esc(it.nome) + '">' +
        '<button type="button" class="icon-btn" data-act="left" aria-label="Sposta ' + esc(it.nome) + ' a sinistra"' + (idx === 0 ? ' disabled' : '') + '>◀</button>' +
        '<button type="button" class="icon-btn danger" data-act="remove" aria-label="Togli ' + esc(it.nome) + ' dal confronto">✕</button>';

      row.querySelector('input[type="range"]').addEventListener('change', function (e) {
        move(id, parseInt(e.target.value, 10) - 1);
      });
      row.querySelector('[data-act="left"]').addEventListener('click', function () {
        move(id, Math.max(0, idx - 1));
      });
      row.querySelector('[data-act="remove"]').addEventListener('click', function () {
        remove(id);
      });
      row.querySelector('[data-act="card"]').addEventListener('click', function () {
        openCard(id);
      });
      selectedList.appendChild(row);
    });
  }

  /* ---------- Picker ---------- */

  function renderCats() {
    catsEl.innerHTML = '';
    var all = [{ id: 'all', label: 'Tutte' }].concat(CATEGORIES);
    all.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.cat === c.id ? ' on' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', state.cat === c.id ? 'true' : 'false');
      b.textContent = c.label;
      b.addEventListener('click', function () {
        state.cat = c.id;
        renderCats();
        renderPicker();
      });
      catsEl.appendChild(b);
    });
  }

  function filteredItems() {
    var q = state.search.trim().toLowerCase();
    return ITEMS.filter(function (it) {
      if (state.cat !== 'all' && it.cat !== state.cat) return false;
      if (!q) return true;
      var catLabel = catById[it.cat] ? catById[it.cat].label : '';
      var hay = (it.nome + ' ' + catLabel + ' ' + it.contesto + ' ' + it.misura + ' ' + fmt(it.m) + ' m').toLowerCase();
      return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
    });
  }

  function renderPicker() {
    var list = filteredItems();
    picker.innerHTML = '';
    pickerEmpty.hidden = list.length > 0;

    list.forEach(function (it) {
      var on = state.selected.indexOf(it.id) !== -1;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick' + (on ? ' on' : '');
      b.dataset.id = it.id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var sh = SHAPES[it.shape] || SHAPES.person;
      var ratio = Math.max(0.3, Math.min(5, sh.aspect));
      var thumb = '<div class="pick-thumb"><div style="height:46px;width:' + (46 * ratio).toFixed(1) +
        'px;max-width:100%;color:' + colorOf(it) + ';line-height:0">' + svgFor(it.shape, colorOf(it)) + '</div></div>';
      b.innerHTML = thumb +
        '<span class="pick-add" aria-hidden="true">' + (on ? '✓' : '+') + '</span>' +
        '<span class="pick-name">' + esc(it.nome) + '</span>' +
        '<span class="pick-meta">' + fmt(it.m) + ' m · ' + esc(it.misura) + '</span>';
      b.addEventListener('click', function () { toggle(it.id); });
      picker.appendChild(b);
    });

    fitSvgs(picker);
  }

  function syncPickerState() {
    Array.prototype.forEach.call(picker.querySelectorAll('.pick'), function (el) {
      var on = state.selected.indexOf(el.dataset.id) !== -1;
      el.classList.toggle('on', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
      var add = el.querySelector('.pick-add');
      if (add) add.textContent = on ? '✓' : '+';
    });
  }

  /* ---------- Actions ---------- */

  function commit() {
    renderStage();
    renderSelected();
    syncPickerState();
    var base = location.href.split('#')[0];
    if (state.selected.length) {
      history.replaceState(null, '', base + '#' + state.selected.join(','));
    } else {
      history.replaceState(null, '', base);
    }
  }

  function add(id) {
    if (!byId[id] || state.selected.indexOf(id) !== -1) return;
    if (state.selected.length >= MAX) {
      toast('Puoi confrontare al massimo ' + MAX + ' cose alla volta. Togline una.');
      return;
    }
    state.selected.push(id);
    commit();
  }

  function remove(id) {
    state.selected = state.selected.filter(function (x) { return x !== id; });
    commit();
  }

  function toggle(id) {
    if (state.selected.indexOf(id) !== -1) remove(id); else add(id);
  }

  function move(id, newIndex) {
    var from = state.selected.indexOf(id);
    if (from === -1) return;
    var to = Math.max(0, Math.min(state.selected.length - 1, newIndex));
    if (to === from) { renderSelected(); return; }
    state.selected.splice(from, 1);
    state.selected.splice(to, 0, id);
    commit();
  }

  function sortByHeight() {
    state.selected.sort(function (a, b) { return byId[b].m - byId[a].m; });
    commit();
    toast('Confronto ordinato dal più alto al più basso.');
  }

  /* ---------- Card ---------- */

  function openCard(id) {
    var it = byId[id];
    if (!it) return;
    lastFocus = document.activeElement;
    var cat = catById[it.cat];
    var sh = SHAPES[it.shape] || SHAPES.person;
    var artH = Math.min(150, 190 / sh.aspect);
    artH = Math.max(46, artH);
    var personH = artH * PERSON.altezza / it.m;
    var times = it.m / PERSON.altezza;
    var inSel = state.selected.indexOf(id) !== -1;
    var personBlock = personH >= 10
      ? '<div class="hero-person" style="height:' + personH.toFixed(1) + 'px" title="Persona di riferimento, 1,75 m">' +
        svgFor('person', '#ffd166') + '</div>'
      : '';

    modalBox.innerHTML =
      '<button type="button" class="modal-close" data-act="close" aria-label="Chiudi la scheda">✕</button>' +
      '<div class="card-hero">' +
        '<div class="hero-art" style="height:' + artH.toFixed(1) + 'px;color:' + colorOf(it) + '">' + svgFor(it.shape, colorOf(it)) + '</div>' +
        personBlock +
        '<div class="hero-big"><div class="num">' + fmt(it.m) + ' m</div><div class="unit">' + esc(it.misura) + '</div></div>' +
      '</div>' +
      '<span class="badge" style="background:' + hexA(colorOf(it), 0.22) + ';color:' + colorOf(it) + '">' + esc(cat ? cat.label : '') + '</span>' +
      '<h2 id="modalTitle">' + esc(it.nome) + '</h2>' +
      '<p class="card-context">' + esc(it.contesto) + '</p>' +
      '<div class="card-facts">' +
        '<div class="fact"><b>' + fmt(it.m) + ' metri</b><span>' + esc(it.misura) + ' reale</span></div>' +
        '<div class="fact"><b>× ' + (times >= 10 ? fmt(Math.round(times)) : numFmt.format(times)) + ' una persona</b><span>' +
          esc(times >= 10 ? 'persone di 1,75 m una sopra l\'altra' : 'volte 1,75 m') + '</span></div>' +
      '</div>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn primary" data-act="toggle">' + (inSel ? 'Togli dal confronto' : 'Aggiungi al confronto') + '</button>' +
        '<button type="button" class="btn ghost" data-act="close">Chiudi</button>' +
      '</div>';

    fitSvgs(modalBox);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalBox.querySelector('[data-act="close"]').focus();

    Array.prototype.forEach.call(modalBox.querySelectorAll('[data-act="close"]'), function (b) {
      b.addEventListener('click', closeCard);
    });
    modalBox.querySelector('[data-act="toggle"]').addEventListener('click', function () {
      toggle(id);
      closeCard();
    });
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    var r = parseInt(h.substring(0, 2), 16);
    var g = parseInt(h.substring(2, 4), 16);
    var b = parseInt(h.substring(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function closeCard() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Share ---------- */

  function buildShareText() {
    var list = state.selected.map(function (id) { return byId[id]; }).filter(Boolean);
    var lines = list.map(function (it) {
      var c = catById[it.cat] ? catById[it.cat].label : '';
      return '• ' + it.nome + ' (' + c + '): ' + fmt(it.m) + ' m — ' + it.misura;
    });
    var url = location.href;
    return 'Quanto è Grande? Confronto alla stessa scala\n' +
      lines.join('\n') +
      '\n• Persona di riferimento: 1,75 m' +
      '\n' + url;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* niente da fare */ }
    document.body.removeChild(ta);
  }

  function shareComparison() {
    if (state.selected.length === 0) {
      toast('Aggiungi almeno una cosa prima di condividere.');
      return;
    }
    var text = buildShareText();
    if (navigator.share) {
      navigator.share({ title: 'Quanto è Grande?', text: text }).then(function () {
        toast('Confronto condiviso.');
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(text).then(function () { toast('Testo del confronto copiato negli appunti.'); });
      });
    } else {
      copyText(text).then(function () { toast('Testo del confronto copiato negli appunti.'); });
    }
  }

  /* ---------- Init ---------- */

  function loadFromHash() {
    var raw = location.hash.replace(/^#/, '');
    if (!raw) return;
    var ids = decodeURIComponent(raw).split(',').map(function (s) { return s.trim(); }).filter(function (id) {
      return !!byId[id];
    });
    var uniq = [];
    ids.forEach(function (id) { if (uniq.indexOf(id) === -1) uniq.push(id); });
    if (uniq.length) state.selected = uniq.slice(0, MAX);
  }

  function init() {
    loadFromHash();
    if (state.selected.length === 0) {
      state.selected = DEFAULT_SEL.filter(function (id) { return !!byId[id]; });
    }

    $('totalCount').textContent = ITEMS.length + ' cose in ' + CATEGORIES.length + ' categorie';
    $('sortBtn').addEventListener('click', sortByHeight);
    $('shareBtn').addEventListener('click', shareComparison);

    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      renderPicker();
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeCard();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeCard();
    });

    window.addEventListener('hashchange', function () {
      var prev = state.selected.slice();
      state.selected = [];
      loadFromHash();
      if (state.selected.length === 0) return;
      if (state.selected.join(',') !== prev.join(',')) {
        renderStage();
        renderSelected();
        syncPickerState();
      }
    });

    renderCats();
    renderPicker();
    commit();

    if ('ResizeObserver' in window) {
      var raf = null;
      new ResizeObserver(function () {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () { renderStage(); });
      }).observe(stage);
    } else {
      window.addEventListener('resize', renderStage);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
