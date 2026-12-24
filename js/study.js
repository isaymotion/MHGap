/* MH Gap Study - study screens: modules, study guide, high yield, flashcards (spaced repetition),
   chapter quiz with pre-test and post-test, recommendation finder, Master Chart lookup, glossary.
   Loaded before js/app.js; app.js calls window.MG_APP(api) once, just before the first route. */
window.MG_APP = function (api) {
  'use strict';
  var VIEWS = api.VIEWS, AFTER = api.AFTER, NAV = api.NAV, TITLES = api.TITLES, SEARCH_INDEX = api.SEARCH_INDEX;
  var store = api.store, esc = api.esc, rich = api.rich, icon = api.icon, crumb = api.crumb, route = api.route;
  var MG = window.MG, RECS = window.MG_RECS || [], REC_MODS = window.MG_REC_MODULES || {};
  var GLOSS = window.MG_GLOSSARY || [], ABBR = window.MG_ABBR || [], MASTER = window.MG_MASTER || { conditions: [], emergencies: [], rules: [] };
  var DECKS = window.MG_DECKS || [];
  var main = document.getElementById('main');

  api.ICONS.cards = '<rect x="3.5" y="6.5" width="13" height="13" rx="2.5"/><path d="M7.5 6.5v-1a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>';
  api.ICONS.check = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
  api.ICONS.chart = '<path d="M5 4v6a3 3 0 0 0 3 3h8M13 9.5l3.5 3.5L13 16.5M5 13v7"/>';
  api.ICONS.scale = '<path d="M12 4v16M6 20h12M5 7h14M5 7l-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>';
  api.ICONS.az = '<path d="M4 17l3.5-10L11 17M5.2 14h4.6M14 7h6l-6 10h6"/>';
  api.ICONS.alert = '<path d="M12 4l9 15.5H3zM12 10v4.5M12 17.2v.3"/>';

  /* ---------- small helpers ---------- */
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
  function readyMods() { return MG.mods.filter(function (m) { return m.ready; }); }
  function part(id, p) { return (MG.data[id] || {})[p]; }
  function recsFor(mod) { return RECS.filter(function (r) { return mod.recs.indexOf(r.mod) !== -1; }); }
  function modByCode(code) { code = String(code).toLowerCase(); for (var i = 0; i < MG.mods.length; i++) if (MG.mods[i].code.toLowerCase() === code || MG.mods[i].id === code) return MG.mods[i]; return null; }
  function modForRec(r) { for (var i = 0; i < MG.mods.length; i++) if (MG.mods[i].recs.indexOf(r.mod) !== -1) return MG.mods[i]; return null; }

  /* ---------- bookmarks: marks = { '#/route': { t: title, k: kind, d: time } } ---------- */
  function marks() { var m = store.get('marks', {}); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; }
  function setMark(href, v) { var m = marks(); if (v) m[href] = v; else delete m[href]; store.set('marks', m); }
  var MARK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V4.5a1 1 0 0 1 1-1z"/></svg>';
  function markBtn(href, title, kind, wide) {
    var on = !!marks()[href];
    return '<button type="button" class="mark' + (wide ? ' mark--wide btn' : '') + '" aria-pressed="' + on + '" aria-label="' + (wide ? (on ? 'Saved: ' : 'Save: ') : 'Bookmark: ') + esc(title) + '" data-mark="' + esc(href) + '" data-mt="' + esc(title) + '" data-mk="' + esc(kind) + '">' + MARK_SVG + (wide ? '<span>' + (on ? 'Saved' : 'Save') + '</span>' : '') + '</button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-mark]') : null; if (!b) return;
    var href = b.getAttribute('data-mark'), on = !marks()[href];
    setMark(href, on ? { t: b.getAttribute('data-mt'), k: b.getAttribute('data-mk'), d: Date.now() } : null);
    document.querySelectorAll('[data-mark]').forEach(function (x) { if (x.getAttribute('data-mark') !== href) return; x.setAttribute('aria-pressed', String(on)); var l = x.querySelector('span'); if (l) { l.textContent = on ? 'Saved' : 'Save'; x.setAttribute('aria-label', (on ? 'Saved: ' : 'Save: ') + b.getAttribute('data-mt')); } });
  });

  /* ---------- open cards: kept when a page is reached with back or forward, so its place is not lost ---------- */
  var opened = {};
  function openSet(screen, id) { if (!window.MG_BACK || !opened[screen]) { opened[screen] = {}; if (id) opened[screen][id] = 1; } return opened[screen]; }
  main.addEventListener('toggle', function (e) {
    var d = e.target, k = d.getAttribute && d.getAttribute('data-open'); if (!k) return;
    var s = k.split('/'), o = opened[s[0]] = opened[s[0]] || {}; if (d.open) o[s[1]] = 1; else delete o[s[1]];
  }, true);

  /* ---------- mistakes: { cardKey: { n: times missed, d: day } }; a right answer clears the entry ---------- */
  function mistakes() { var m = store.get('mistakes', {}); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; }
  function logAnswer(key, ok) {
    var m = mistakes();
    if (ok) { if (!m[key]) return; delete m[key]; } else m[key] = { n: ((m[key] || {}).n || 0) + 1, d: today() };
    store.set('mistakes', m);
  }

  /* ---------- glossary: tap a dotted term to see its definition ---------- */
  var GL_SKIP = { 'cognitive': 1, 'fits': 1, 'autonomy': 1, 'privacy': 1, 'confidentiality': 1, 'disability': 1, 'relapse': 1, 'social network': 1, 'stigma': 1, 'motor twitching': 1 };
  var glMap = {}, glRe = null;
  (function () {
    var names = [];
    GLOSS.forEach(function (g, i) {
      [g.term].concat(g.aka || []).forEach(function (n) {
        var k = String(n).toLowerCase();
        if (k.length < 4 || GL_SKIP[k] || glMap[k] != null) return;
        glMap[k] = i; names.push(k);
      });
    });
    names.sort(function (a, b) { return b.length - a.length; });
    if (names.length) glRe = new RegExp('(^|[^A-Za-z])(' + names.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }).join('|') + ')(?![A-Za-z])', 'gi');
  })();
  function glossOn() { return store.get('glossTap', true) !== false; }
  function gloss(html) {   // html is already escaped; link the first use of each term outside tags
    if (!glRe || !glossOn()) return html;
    var seen = {};
    return html.split(/(<[^>]+>)/).map(function (seg) {
      if (seg.charAt(0) === '<') return seg;
      return seg.replace(glRe, function (m, pre, term) {
        var k = term.toLowerCase();
        if (seen[k]) return m;
        seen[k] = 1;
        return pre + '<button type="button" class="gl" data-gl="' + glMap[k] + '">' + term + '</button>';
      });
    }).join('');
  }
  var glPop = null;
  function closeGloss() { if (glPop) { glPop.remove(); glPop = null; } }
  function openGloss(i) {
    closeGloss();
    var g = GLOSS[i]; if (!g) return;
    glPop = document.createElement('div');
    glPop.className = 'gl-pop'; glPop.setAttribute('role', 'dialog'); glPop.setAttribute('aria-label', 'Glossary: ' + g.term);
    glPop.innerHTML = '<div class="gl-pop__head"><strong>' + esc(g.term) + (g.aka && g.aka.length ? ' <span class="muted">(' + esc(g.aka.join(', ')) + ')</span>' : '') + '</strong><button type="button" class="btn gl-pop__close">Close</button></div><p>' + esc(g.def) + '</p><p class="gl-pop__src">' + (g.src === '2016' ? 'After the glossary of the WHO mhGAP Intervention Guide 2.0, 2016, in the app\'s own words' : 'WHO mhGAP guideline glossary, 2023') + '</p>';
    document.body.appendChild(glPop);
    glPop.querySelector('.gl-pop__close').focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-gl]') : null;
    if (b) { e.preventDefault(); openGloss(+b.getAttribute('data-gl')); return; }
    if (glPop && (e.target.closest('.gl-pop__close') || !glPop.contains(e.target))) closeGloss();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeGloss(); });
  window.addEventListener('hashchange', closeGloss);

  /* ---------- content blocks ---------- */
  function R(s) { return gloss(rich(s)); }
  // long medicine names get a soft hyphen in tables, so narrow phone columns never split them mid-syllable
  function shy(h) { return h.replace(/\b(carba)(mazepine)|\b(chlor)(promazine)|\b(pheno)(barbital)|\b(trihexy)(phenidyl)|\b(fluphen)(azine)|\b(methyl)(phenidate)|\b(benzo)(diazepine)|\b(bupre)(norphine)|\b(acam)(prosate)|\b(hallu)(cinogens)/gi, function () { var a = arguments, i; for (i = 1; i < 21; i += 2) if (a[i]) return a[i] + '&shy;' + a[i + 1]; return a[0]; }); }
  // Philippine crisis lines (data/hotlines.js): local information, kept apart from WHO text
  var HOT = window.MG_HOTLINES || { lines: [] };
  function hotlines() {
    return '<aside class="hot" aria-label="Crisis hotlines in the Philippines">' + HOT.lines.map(function (l) {
      return '<div class="hot__i"><p class="hot__n">' + esc(l.name) + '</p><p class="hot__a">' + rich(l.about) + '</p><div class="hot__b">' + l.nums.map(function (n) {
        return '<a class="hot__t" href="tel:' + esc(n[1]) + '"><strong>' + esc(n[0]) + '</strong>' + (n[2] ? '<span>' + esc(n[2]) + '</span>' : '') + '</a>'; }).join('') + '</div></div>'; }).join('') +
      '<p class="hot__f">Not WHO text. Numbers checked ' + esc(HOT.checked) + '. Lines can change: if one does not connect, try the next.</p></aside>';
  }
  function hotText() { return 'crisis hotline helpline suicide ' + HOT.lines.map(function (l) { return l.name + ' ' + plain(l.about) + ' ' + l.nums.map(function (n) { return n[0]; }).join(' '); }).join(' '); }
  function block(b) {
    if (typeof b === 'string') return '<p>' + R(b) + '</p>';
    if (b.ul) return '<ul>' + b.ul.map(function (x) { return '<li>' + R(x) + '</li>'; }).join('') + '</ul>';
    if (b.ol) return '<ol>' + b.ol.map(function (x) { return '<li>' + R(x) + '</li>'; }).join('') + '</ol>';
    if (b.table) return '<div class="table-wrap' + (b.table.head.length === 3 && b.table.head[1] === 'Side-effects' ? ' table-wrap--med' : '') + '"><table><thead><tr>' + b.table.head.map(function (h) { return '<th scope="col">' + shy(rich(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + shy(R(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    if (b.tip) return '<div class="callout callout--good"><p class="callout__title">' + esc(b.title || 'Clinical tip') + '</p>' + R(b.tip) + '</div>';
    if (b.note) return '<div class="callout callout--upd"><p class="callout__title">' + esc(b.title || 'Updated 2023') + '</p>' + R(b.note) + '</div>';
    if (b.dodont) return '<div class="dodont"><div class="dodont__c dodont__c--do"><p class="dodont__t">Do</p><ul>' + b.dodont['do'].map(function (x) { return '<li>' + R(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="dodont__c dodont__c--dont"><p class="dodont__t">Do not</p><ul>' + b.dodont.dont.map(function (x) { return '<li>' + R(x) + '</li>'; }).join('') + '</ul></div></div>';
    if (b.hotlines) return hotlines();
    if (b.beyond) return '<aside class="beyond" aria-label="Beyond mhGAP, from ' + esc(b.beyond.src) + '"><p class="beyond__k">Beyond mhGAP<span class="beyond__src">' + esc(b.beyond.src) + '</span></p><p class="beyond__t">' + esc(b.beyond.title) + '</p><ul>' +
      b.beyond.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul><p class="beyond__f">Not WHO text. ' + esc(b.beyond.from) + '.</p></aside>';
    return '';
  }
  function blockText(b) {
    if (typeof b === 'string') return plain(b);
    if (b.ul || b.ol) return (b.ul || b.ol).map(plain).join(' ');
    if (b.table) return b.table.rows.map(function (r) { return r.map(plain).join(' '); }).join(' ');
    if (b.tip || b.note) return plain(b.tip || b.note);
    if (b.dodont) return b.dodont['do'].concat(b.dodont.dont).map(plain).join(' ');
    if (b.hotlines) return hotText();
    if (b.beyond) return b.beyond.src + ' ' + b.beyond.title + ' ' + b.beyond.items.map(plain).join(' ');
    return '';
  }

  /* ---------- recommendations ---------- */
  var STATUS = { 'new': 'New 2023', update: 'Updated 2023', retained: 'Retained', none: 'No recommendation' };
  var TYPES = { med: 'Medicine', psych: 'Psychological or psychosocial', exercise: 'Physical exercise', service: 'Service or delivery' };
  function recCard(r, opts) {
    opts = opts || {};
    var lines = r.text.split('\n'), html = '', inList = false;
    lines.forEach(function (l) {
      if (l.indexOf('• ') === 0) { if (!inList) { html += '<ul>'; inList = true; } html += '<li>' + esc(l.slice(2)) + '</li>'; }
      else { if (inList) { html += '</ul>'; inList = false; } html += '<p>' + esc(l) + '</p>'; }
    });
    if (inList) html += '</ul>';
    var m = modForRec(r);
    return '<article class="rec rec--' + esc((r.strength || 'none').toLowerCase()) + '" id="rec-' + esc(r.id) + '">' +
      '<header class="rec__head"><span class="rec__id">' + esc(r.id) + '</span><span class="chip chip--' + esc(r.status) + '">' + esc(STATUS[r.status] || r.status) + '</span>' +
      (r.strength ? '<span class="chip chip--' + esc(r.strength.toLowerCase()) + '">' + esc(r.strength) + '</span>' : '') +
      (r.certainty ? '<span class="chip">' + esc(r.certainty) + ' certainty</span>' : '') + markBtn('#/recs/' + r.id, r.id + ': ' + plain(r.text).split('\n')[0].slice(0, 90) + (r.text.length > 90 ? '…' : ''), 'Recommendations') + '</header>' +
      '<div class="rec__text">' + html + '</div>' +
      (r.note ? '<p class="rec__note">' + esc(r.note) + '</p>' : '') +
      '<p class="rec__grade">' + esc(r.grade) + '</p>' +
      (opts.link && m ? '<p class="rec__more"><a href="#/m/' + m.id + '">' + esc(m.title) + '</a></p>' : '') +
      '</article>';
  }
  var recState = { mod: '', strength: '', certainty: '', status: '', type: '', q: '' };
  function recFilter() {
    var q = recState.q.trim().toLowerCase();
    return RECS.filter(function (r) {
      if (recState.mod && r.mod !== recState.mod) return false;
      if (recState.strength && r.strength !== recState.strength) return false;
      if (recState.certainty && r.certainty !== recState.certainty) return false;
      if (recState.status && r.status !== recState.status) return false;
      if (recState.type && r.type.indexOf(recState.type) === -1) return false;
      if (q && (r.id + ' ' + r.text).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }
  function sel(name, label, opts, cur) {
    return '<label class="field"><span class="field__l">' + esc(label) + '</span><select name="' + name + '" data-rec-filter>' +
      opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (cur === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
  }
  function recList() {
    var list = recFilter();
    return '<p class="muted rec-count" role="status">' + list.length + ' of ' + RECS.length + ' entries</p>' +
      (list.length ? list.map(function (r) { return recCard(r, { link: true }); }).join('') : '<div class="empty"><h2>No match</h2><p>Clear a filter to see more recommendations.</p></div>');
  }
  VIEWS.recs = function (arg) {
    if (arg) {
      var hit = RECS.filter(function (r) { return r.id.toLowerCase() === String(arg).toLowerCase(); })[0];
      if (hit) recState = { mod: hit.mod, strength: '', certainty: '', status: '', type: '', q: '' };
      else if (REC_MODS[String(arg).toUpperCase()]) recState = { mod: String(arg).toUpperCase(), strength: '', certainty: '', status: '', type: '', q: '' };
    }
    var mods = [['', 'All modules']].concat(Object.keys(REC_MODS).map(function (k) { return [k, REC_MODS[k] + ' (' + k + ')']; }));
    return '<div class="wrap page recs"><header class="page__head"><h1>Recommendations</h1><p>The 2023 mhGAP guideline, quoted from its summary table. Filter by module, strength, certainty and type. <a href="#/grade">How to read a recommendation</a></p></header>' +
      '<div class="filters-grid">' +
      sel('mod', 'Module', mods, recState.mod) +
      sel('strength', 'Strength', [['', 'Any strength'], ['Strong', 'Strong'], ['Conditional', 'Conditional']], recState.strength) +
      sel('certainty', 'Certainty of evidence', [['', 'Any certainty'], ['High', 'High'], ['Moderate', 'Moderate'], ['Low', 'Low'], ['Very low', 'Very low']], recState.certainty) +
      sel('status', 'Status', [['', 'Any status'], ['new', 'New in 2023'], ['update', 'Updated in 2023'], ['retained', 'Retained'], ['none', 'No recommendation']], recState.status) +
      sel('type', 'Type', [['', 'Any type']].concat(Object.keys(TYPES).map(function (k) { return [k, TYPES[k]]; })), recState.type) +
      '<label class="field field--wide"><span class="field__l">Words</span><input type="search" name="q" data-rec-filter placeholder="For example valproate, CBT, carers" value="' + esc(recState.q) + '"></label>' +
      '</div><p><button type="button" class="link-btn" data-rec-clear>Clear filters</button></p>' +
      '<div id="rec-list">' + recList() + '</div>' +
      '<p class="src">Source: Mental Health Gap Action Programme (mhGAP) guideline for mental, neurological and substance use disorders. Geneva: World Health Organization; 2023. Licence: CC BY-NC-SA 3.0 IGO.</p></div>';
  };
  AFTER.recs = function (arg) {
    function upd() { var l = document.getElementById('rec-list'); if (l) l.innerHTML = recList(); }
    main.querySelectorAll('[data-rec-filter]').forEach(function (el) {
      el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', function () { recState[el.name] = el.value; upd(); });
    });
    var c = main.querySelector('[data-rec-clear]');
    if (c) c.addEventListener('click', function () { recState = { mod: '', strength: '', certainty: '', status: '', type: '', q: '' }; route({ keepScroll: true }); });
    if (arg) { var t = document.getElementById('rec-' + String(arg).toUpperCase()); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); t.classList.add('is-target'); }, 60); }
  };
  TITLES.recs = 'Recommendations';

  /* ---------- spaced repetition (SM-2 style, as in the Kaplan, Stahl and DSM apps) ---------- */
  var SRS = store.get('srs', {}) || {};
  function saveSRS() { store.set('srs', SRS); }
  function srsNext(s, g) {
    s = s || { i: 0, e: 2.5, r: 0, l: 0 };
    var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e = e + 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }
  function ivLabel(i) { return i === 0 ? 'Today' : i === 1 ? '1 day' : i < 30 ? i + ' days' : i < 365 ? Math.round(i / 30) + ' mo' : (i / 365).toFixed(1) + ' yr'; }
  function isDue(key) { var s = SRS[key]; return !!s && s.d <= today(); }
  function newSeenToday() { var n = store.get('newToday', null); return n && n.day === today() ? n.n : 0; }
  function newPerDay() { return +store.get('newPerDay', 20) || 20; }
  function rateCard(key, g) {
    var wasNew = !SRS[key];
    SRS[key] = srsNext(SRS[key], g); saveSRS();
    if (wasNew) store.set('newToday', { day: today(), n: newSeenToday() + 1 });
  }
  function allCards(modId, deck) {
    var out = [];
    (modId ? [MG.mod(modId)] : readyMods()).forEach(function (m) {
      if (!m) return;
      var c = part(m.id, 'cards') || {};
      DECKS.forEach(function (d) {
        if (deck && d[0] !== deck) return;
        (c[d[0]] || []).forEach(function (card) {
          out.push({ key: m.id + '/' + d[0] + '/' + card.id, mod: m, deck: d[0], deckLabel: d[1], c: card });
        });
      });
    });
    return out;
  }
  function deckStats(cards) {
    var s = { total: cards.length, due: 0, fresh: 0, learned: 0 };
    cards.forEach(function (x) { var v = SRS[x.key]; if (!v) s.fresh++; else { if (v.d <= today()) s.due++; if (v.i >= 21) s.learned++; } });
    return s;
  }
  function reviewQueue() {
    var all = allCards(), due = shuffle(all.filter(function (x) { return isDue(x.key); }));
    var room = Math.max(0, newPerDay() - newSeenToday());
    var fresh = all.filter(function (x) { return !SRS[x.key]; }).slice(0, room);
    return { due: due, fresh: fresh, queue: due.concat(fresh) };
  }

  /* ---------- card player ---------- */
  var player = null;
  function startPlayer(el, cards, opts) {
    opts = opts || {};
    player = { el: el, cards: cards, i: 0, shown: false, picked: null, order: null, done: 0, again: 0, opts: opts };
    paintPlayer();
  }
  function paintPlayer() {
    var p = player; if (!p || !p.el.isConnected) return;
    if (p.i >= p.cards.length) {
      p.el.innerHTML = '<div class="card done-card"><h2>' + (p.cards.length ? 'Session finished' : 'Nothing to review') + '</h2><p>' +
        (p.cards.length ? p.done + ' card' + (p.done === 1 ? '' : 's') + ' reviewed' + (p.again ? ', ' + p.again + ' marked Again and due today.' : '.') : 'No cards are due and today\'s new cards are done.') + '</p>' +
        '<p><a class="btn btn--solid" href="' + esc(p.opts.back || '#/') + '">' + esc(p.opts.backLabel || 'Back') + '</a></p></div>';
      return;
    }
    var x = p.cards[p.i], c = x.c, mcq = !!c.choices, s = SRS[x.key];
    if (mcq && !p.order) p.order = shuffle(c.choices.map(function (_, k) { return k; }));
    var status = !s ? 'New' : s.i >= 21 ? 'Learned' : 'Learning';
    var html = '<div class="tally"><span>Card ' + (p.i + 1) + ' of ' + p.cards.length + '</span><span class="tally__bar"><span class="tally__known" style="width:' + Math.round(p.i / p.cards.length * 100) + '%"></span></span></div>' +
      '<div class="face"><div class="face__top"><span class="face__tag">' + esc(x.mod.code + ' · ' + x.deckLabel + (c.tag ? ' · ' + c.tag : '')) + '</span><span class="face__status">' + status + '</span>' + markBtn('#/card/' + x.key, c.q, 'Flashcards') + '</div>' +
      '<p class="face__q">' + esc(c.q) + '</p>';
    if (mcq) {
      html += '<ol class="choices">' + p.order.map(function (k, n) {
        var cls = 'choice';
        if (p.shown) { if (k === c.answer) cls += ' is-correct'; else if (k === p.picked) cls += ' is-wrong'; }
        return '<li><button type="button" class="' + cls + '" data-pick="' + k + '"' + (p.shown ? ' disabled' : '') + '><span class="choice__key">' + String.fromCharCode(65 + n) + '</span><span>' + esc(c.choices[k]) + '</span></button></li>';
      }).join('') + '</ol>';
      if (p.shown) html += '<p class="verdict ' + (p.picked === c.answer ? 'is-right' : 'is-wrong') + '">' + (p.picked === c.answer ? 'Correct' : 'Not quite') + '</p><p class="face__why">' + esc(c.why || '') + '</p>';
    } else if (p.shown) {
      html += '<p class="face__a">' + esc(c.a) + '</p>' + (c.why ? '<p class="face__why">' + esc(c.why) + '</p>' : '');
    }
    html += '</div>';
    if (!p.shown) {
      html += '<div class="card-nav">' + (mcq ? '<span class="card-nav__pos">Choose an answer.</span>' : '<button type="button" class="btn btn--solid" data-show>Show answer</button>') + '<button type="button" class="link-btn" data-skip>Skip</button></div>';
    } else {
      var sug = mcq ? (p.picked === c.answer ? 3 : 1) : 0;
      html += '<div class="rate" role="group" aria-label="How well did you know this?">' + [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(function (r) {
        return '<button type="button" class="btn rate__b rate__b--' + r[0] + (sug === r[0] ? ' is-suggested' : '') + '" data-rate="' + r[0] + '"><span>' + r[1] + '</span><small>' + ivLabel(srsNext(s, r[0]).i) + '</small></button>';
      }).join('') + '</div>';
    }
    html += '<p class="kbd-help">Keys: <kbd>Space</kbd> show answer, <kbd>1</kbd> to <kbd>4</kbd> rate' + (mcq ? ', <kbd>A</kbd> to <kbd>D</kbd> choose' : '') + '.</p>';
    p.el.innerHTML = html;
  }
  function playerAct(kind, val) {
    var p = player; if (!p || !p.el.isConnected || p.i >= p.cards.length) return false;
    var x = p.cards[p.i];
    if (kind === 'show' && !p.shown && !x.c.choices) { p.shown = true; }
    else if (kind === 'pick' && !p.shown && x.c.choices) { p.picked = val; p.shown = true; logAnswer(x.key, val === x.c.answer); }
    else if (kind === 'rate' && p.shown) {
      if (!x.c.choices && val !== 2) logAnswer(x.key, val > 2);
      rateCard(x.key, val); p.done++; if (val === 1) p.again++;
      p.i++; p.shown = false; p.picked = null; p.order = null;
    }
    else if (kind === 'skip') { p.i++; p.shown = false; p.picked = null; p.order = null; }
    else return false;
    paintPlayer();
    var f = p.el.querySelector('.face'); if (f && kind !== 'show' && kind !== 'pick') window.scrollTo(0, Math.max(0, p.el.getBoundingClientRect().top + window.scrollY - 90));
    return true;
  }
  main.addEventListener('click', function (e) {
    if (!player || !player.el.contains(e.target)) return;
    var b = e.target.closest('[data-show],[data-pick],[data-rate],[data-skip]'); if (!b) return;
    if (b.hasAttribute('data-show')) playerAct('show');
    else if (b.hasAttribute('data-pick')) playerAct('pick', +b.getAttribute('data-pick'));
    else if (b.hasAttribute('data-rate')) playerAct('rate', +b.getAttribute('data-rate'));
    else playerAct('skip');
  });
  document.addEventListener('keydown', function (e) {
    if (!player || !player.el.isConnected || e.metaKey || e.ctrlKey || e.altKey) return;
    var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    var p = player, x = p.cards[p.i]; if (!x) return;
    var k = e.key.toLowerCase(), ok = false;
    if ((k === ' ' || k === 'enter') && !p.shown && !x.c.choices && !(e.target.closest && e.target.closest('button,a'))) ok = playerAct('show');
    else if (p.shown && /^[1-4]$/.test(k)) ok = playerAct('rate', +k);
    else if (!p.shown && x.c.choices && /^[a-f]$/.test(k) && p.order && p.order[k.charCodeAt(0) - 97] != null) ok = playerAct('pick', p.order[k.charCodeAt(0) - 97]);
    if (ok) e.preventDefault();
  });

  /* ---------- daily review ---------- */
  VIEWS.review = function () {
    var q = reviewQueue(), all = allCards(), st = deckStats(all);
    return '<div class="wrap page"><header class="page__head"><h1>Daily review</h1><p>Every card that is due today from all chapters, then new cards up to your daily limit.</p></header>' +
      '<div class="statrow"><div class="stat"><b>' + q.due.length + '</b><span>due today</span></div><div class="stat"><b>' + q.fresh.length + '</b><span>new today</span></div><div class="stat"><b>' + st.learned + '</b><span>learned of ' + st.total + '</span></div></div>' +
      '<div class="setting"><span class="setting__l">New cards a day</span><div class="seg">' + [10, 20, 40].map(function (n) {
        return '<label><input type="radio" name="newPerDay" value="' + n + '"' + (newPerDay() === n ? ' checked' : '') + '><span>' + n + '</span></label>';
      }).join('') + '</div></div>' +
      '<div id="player" class="player"></div></div>';
  };
  AFTER.review = function () {
    startPlayer(document.getElementById('player'), reviewQueue().queue, { back: '#/modules', backLabel: 'Go to modules' });
    main.querySelectorAll('input[name="newPerDay"]').forEach(function (r) { r.addEventListener('change', function () { store.set('newPerDay', +r.value); route({ keepScroll: true }); }); });
  };
  TITLES.review = 'Daily review';

  /* ---------- modules list ---------- */
  function modRow(m) {
    var cards = m.ready ? allCards(m.id) : [], st = deckStats(cards), n = recsFor(m).length;
    var meta = m.ready
      ? (st.due ? st.due + ' due · ' : '') + st.learned + ' of ' + st.total + ' cards learned'
      : (n ? n + ' recommendations ready · ' : '') + 'study guide coming';
    return '<a class="row modrow' + (m.ready ? '' : ' modrow--soon') + '" href="#/m/' + m.id + '"><span class="row__num">' + m.n + '</span><span class="modrow__b"><span class="modrow__t">' + esc(m.title) + ' <span class="modrow__code">' + esc(m.code) + '</span></span><span class="modrow__m">' + esc(meta) + '</span></span>' + icon('chevron', 'modrow__go') + '</a>';
  }
  VIEWS.modules = function () {
    return '<div class="wrap page"><header class="page__head"><h1>Modules</h1><p>Chapters follow the mhGAP Intervention Guide 2.0. Each one carries the 2023 guideline recommendations for its conditions.</p></header>' +
      '<div class="rows">' + MG.mods.map(modRow).join('') + '</div></div>';
  };
  TITLES.modules = 'Modules';

  /* ---------- chapter pages ---------- */
  function chapTabs(m, cur) {
    var tabs = [];
    if (m.ready) tabs.push(['guide', 'Study guide'], ['hy', 'High yield'], ['cards', 'Flashcards'], ['quiz', 'Quiz']);
    if (m.ready && part(m.id, 'helper')) tabs.splice(1, 0, ['helper', 'Step helper']);
    if (m.recs.length) tabs.push(['recs', 'Recommendations']);
    return '<nav class="filters chaptabs" aria-label="Chapter tools">' + tabs.map(function (t) {
      return '<a class="filter' + (t[0] === cur ? ' is-active' : '') + '" href="#/m/' + m.id + '/' + t[0] + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + esc(t[1]) + '</a>';
    }).join('') + '</nav>';
  }
  function chapHead(m, cur) {
    return crumb('#/modules', 'Modules') + '<header class="page__head"><p class="eyebrow">Chapter ' + m.n + ' · ' + esc(m.code) + '</p><h1>' + esc(m.title) + '</h1><p>' + esc(m.blurb) + '</p></header>' + chapTabs(m, cur);
  }
  function tests() { return store.get('tests', {}) || {}; }
  function guideHTML(id, g, withTests) {
    var m = MG.mod(id), secs = g.sections, t = (tests()[id] || {});
    var links = secs.map(function (s, i) { return '<li><button type="button" class="jumpnav__a" data-jump="' + esc(s.id) + '"><span class="jumpnav__n">' + (i + 1) + '</span>' + esc(s.title) + '</button></li>'; }).join('');
    var testCard = '';
    if (withTests && m) {
      testCard = '<div class="card testcard"><p class="card__k">Pre-test and post-test</p><p>' +
        (t.pre ? 'Pre-test ' + t.pre.score + ' of ' + t.pre.total + '. ' : 'Take the pre-test before reading. ') +
        (t.post ? 'Post-test ' + t.post.score + ' of ' + t.post.total + (t.pre ? ' (' + (t.post.score - t.pre.score >= 0 ? '+' : '') + (t.post.score - t.pre.score) + ').' : '.') : (t.pre ? 'Take the post-test after reading.' : '')) + '</p>' +
        '<p><a class="btn' + (t.pre ? '' : ' btn--solid') + '" href="#/m/' + id + '/quiz/pre">' + (t.pre ? 'Retake pre-test' : 'Pre-test') + '</a> <a class="btn' + (t.pre && !t.post ? ' btn--solid' : '') + '" href="#/m/' + id + '/quiz/post">Post-test</a></p></div>';
    }
    return '<div class="card objectives"><p class="card__k">Objectives</p><ul>' + g.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' + testCard +
      '<div class="jump"><details><summary><span>Jump to a section</span><span class="jump__pos" id="jump-pos">1 of ' + secs.length + '</span></summary><nav class="jumpnav" aria-label="Sections"><ol>' + links + '</ol></nav></details></div>' +
      '<div class="readgrid"><nav class="jumpnav jumpnav--side" aria-label="Sections"><p class="jumpnav__h">Sections</p><ol>' + links + '</ol></nav>' +
      '<article class="guide prose">' + secs.map(function (s, i) {
        return '<section class="gsec" id="s-' + esc(s.id) + '" data-sec="' + esc(s.id) + '"><h2><span class="gsec__n">' + (i + 1) + '</span>' + esc(s.title) + '</h2>' + markBtn((m ? '#/m/' + id + '/guide/' : '#/' + id + '/') + s.id, (m ? m.code + ': ' : '') + s.title, 'Study guides') + s.body.map(block).join('') +
          (s.check && s.check.length ? '<div class="checks"><p class="checks__t">Check yourself</p>' + s.check.map(function (c) {
            return '<details class="check"><summary>' + esc(c.q) + '</summary><p>' + esc(c.a) + '</p></details>';
          }).join('') + '</div>' : '') + '</section>';
      }).join('') + '<p class="src">Source: ' + esc(g.source) + '.</p></article></div>';
  }
  var spyOff = null;
  function wireGuide(secId, resumeKey) {
    if (spyOff) { spyOff(); spyOff = null; }
    var secs = [].slice.call(main.querySelectorAll('.gsec')); if (!secs.length) return;
    var pos = document.getElementById('jump-pos'), det = main.querySelector('.jump details');
    function jump(id, smooth) {
      var el = document.getElementById('s-' + id); if (!el) return;
      if (det) det.open = false;
      document.body.classList.remove('tabbar-hidden');
      el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
    }
    main.querySelectorAll('[data-jump]').forEach(function (b) { b.addEventListener('click', function () { jump(b.getAttribute('data-jump'), false); }); });
    var cur = -1, tick = false;
    function spy() {
      tick = false;
      var top = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 64) + 16 + 52 + 12, k = 0;
      for (var i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top <= top) k = i;
      if (k === cur) return; cur = k;
      var id = secs[k].getAttribute('data-sec');
      main.querySelectorAll('.jumpnav__a').forEach(function (a) { var on = a.getAttribute('data-jump') === id; a.classList.toggle('is-current', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (pos) pos.textContent = (k + 1) + ' of ' + secs.length;
      if (resumeKey) store.set('last', { id: resumeKey, sec: id, title: secs[k].querySelector('h2').textContent.slice(String(k + 1).length) });
    }
    function onScroll() { if (!secs[0].isConnected) { if (spyOff) { spyOff(); spyOff = null; } return; } if (!tick) { tick = true; window.requestAnimationFrame(spy); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    spyOff = function () { window.removeEventListener('scroll', onScroll); };
    spy();
    if (secId) setTimeout(function () { jump(secId, false); }, 40);
  }

  function hyHTML(id) {
    var hy = part(id, 'highyield') || [], hide = !!store.get('hyHide', false);
    return '<div class="setting"><span class="setting__l">Key facts</span><div class="seg"><label><input type="radio" name="hyHide" value="0"' + (hide ? '' : ' checked') + '><span>Show</span></label><label><input type="radio" name="hyHide" value="1"' + (hide ? ' checked' : '') + '><span>Hide key facts</span></label></div></div>' +
      '<div class="hy' + (hide ? ' hy--hide' : '') + '">' + hy.map(function (g) {
        return '<section class="card hy__g"><h2>' + esc(g.h) + '</h2><ul>' + g.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div><p class="muted">With key facts hidden, tap a blank to reveal it.</p>';
  }
  function cardsHTML(m, deck) {
    var c = part(m.id, 'cards') || {};
    var decks = DECKS.filter(function (d) { return (c[d[0]] || []).length; });
    if (deck) return '<p class="crumb crumb--in"><a href="#/m/' + m.id + '/cards">' + icon('back', 'crumb__ico') + 'All decks</a></p><div id="player" class="player"></div>';
    return '<div class="cards">' + decks.map(function (d) {
      var st = deckStats(allCards(m.id, d[0]));
      return '<a class="card deck" href="#/m/' + m.id + '/cards/' + d[0] + '"><span class="deck__t">' + esc(d[1]) + '</span><span class="deck__m">' + st.total + ' cards · ' + st.due + ' due · ' + st.fresh + ' new</span>' +
        '<span class="meter__bar"><span style="width:' + (st.total ? Math.round(st.learned / st.total * 100) : 0) + '%"></span></span></a>';
    }).join('') + '</div><p class="muted">Rate each card Again, Hard, Good or Easy. The schedule brings it back just before you are likely to forget it.</p>';
  }

  /* ---------- quiz (pre-test, post-test, practice) ---------- */
  var quiz = null;
  function quizMenu(m) {
    var t = tests()[m.id] || {}, n = ((part(m.id, 'cards') || {}).cases || []).length;
    function line(k, label) { return t[k] ? label + ': ' + t[k].score + ' of ' + t[k].total : label + ': not taken'; }
    return '<div class="cards"><a class="card deck" href="#/m/' + m.id + '/quiz/pre"><span class="deck__t">Pre-test</span><span class="deck__m">' + esc(line('pre', 'Before reading')) + '</span></a>' +
      '<a class="card deck" href="#/m/' + m.id + '/quiz/post"><span class="deck__t">Post-test</span><span class="deck__m">' + esc(line('post', 'After reading')) + '</span></a>' +
      '<a class="card deck" href="#/m/' + m.id + '/quiz/practice"><span class="deck__t">Practice</span><span class="deck__m">' + n + ' clinical cases, shuffled, not scored</span></a></div>' +
      (t.pre && t.post ? '<div class="callout callout--good"><p class="callout__title">Change in score</p>Pre-test ' + t.pre.score + ' of ' + t.pre.total + ', post-test ' + t.post.score + ' of ' + t.post.total + '.</div>' : '') +
      '<p class="muted">The pre-test and post-test use the same clinical cases, untimed. Take one before reading and one after.</p>';
  }
  function paintQuiz() {
    var q = quiz, el = document.getElementById('quiz'); if (!q || !el) return;
    if (q.i >= q.items.length) {
      if (q.mode !== 'practice') { var t = tests(); (t[q.mod.id] = t[q.mod.id] || {})[q.mode] = { score: q.right, total: q.items.length, day: today() }; store.set('tests', t); }
      el.innerHTML = '<div class="card done-card"><h2>' + q.right + ' of ' + q.items.length + '</h2><p>' + (q.mode === 'pre' ? 'Pre-test saved. Read the study guide, then take the post-test.' : q.mode === 'post' ? 'Post-test saved.' : 'Practice round finished.') + '</p>' +
        (q.missed.length ? '<p class="card__k">Review what you missed</p><ul class="missed">' + q.missed.map(function (c) { return '<li><strong>' + esc(c.q) + '</strong><br>' + esc(c.choices[c.answer]) + '. ' + esc(c.why) + '</li>'; }).join('') + '</ul>' : '') +
        '<p><a class="btn btn--solid" href="#/m/' + q.mod.id + (q.mode === 'pre' ? '/guide' : '/quiz') + '">' + (q.mode === 'pre' ? 'Open the study guide' : 'Back to quiz') + '</a></p></div>';
      return;
    }
    var c = q.items[q.i];
    if (!q.order) q.order = shuffle(c.choices.map(function (_, k) { return k; }));
    el.innerHTML = '<div class="tally"><span>Question ' + (q.i + 1) + ' of ' + q.items.length + '</span><span class="tally__bar"><span class="tally__known" style="width:' + Math.round(q.i / q.items.length * 100) + '%"></span></span></div>' +
      '<div class="face"><div class="face__top"><span class="face__tag">' + esc(c.tag || '') + '</span></div><p class="face__q">' + esc(c.q) + '</p><ol class="choices">' + q.order.map(function (k, n) {
        var cls = 'choice'; if (q.picked != null) { if (k === c.answer) cls += ' is-correct'; else if (k === q.picked) cls += ' is-wrong'; }
        return '<li><button type="button" class="' + cls + '" data-qpick="' + k + '"' + (q.picked != null ? ' disabled' : '') + '><span class="choice__key">' + String.fromCharCode(65 + n) + '</span><span>' + esc(c.choices[k]) + '</span></button></li>';
      }).join('') + '</ol>' +
      (q.picked != null ? '<p class="verdict ' + (q.picked === c.answer ? 'is-right' : 'is-wrong') + '">' + (q.picked === c.answer ? 'Correct' : 'Not quite') + '</p><p class="face__why">' + esc(c.why) + '</p>' : '') + '</div>' +
      (q.picked != null ? '<div class="card-nav"><button type="button" class="btn btn--solid" data-qnext>' + (q.i + 1 === q.items.length ? 'See score' : 'Next question') + '</button></div>' : '');
    var nx = el.querySelector('[data-qnext]'); if (nx) nx.focus();
  }
  main.addEventListener('click', function (e) {
    if (!quiz) return;
    var b = e.target.closest('[data-qpick],[data-qnext]'); if (!b || !b.closest('#quiz')) return;
    var c = quiz.items[quiz.i];
    if (b.hasAttribute('data-qpick') && quiz.picked == null) { quiz.picked = +b.getAttribute('data-qpick'); if (quiz.picked === c.answer) quiz.right++; else quiz.missed.push(c); logAnswer(quiz.mod.id + '/cases/' + c.id, quiz.picked === c.answer); }
    else if (b.hasAttribute('data-qnext')) { quiz.i++; quiz.picked = null; quiz.order = null; window.scrollTo(0, 0); }
    paintQuiz();
  });

  /* ---------- step helper: the assess, manage and follow-up steps as tap-through questions ----------
     data: { source, stages: [[key, label, firstNode]], nodes: { id: question | result } }
     question: { q, list?, hint?, opts: [[label, nextNode]] }
     result:   { title, tone: 'go' | 'stop' | 'warn', items, note?, links?: [[label, href]], next?: [[label, nextNode]] }
     Answers stay in memory only and are never saved. */
  var helper = null;
  function startHelper(m, stage) {
    var h = part(m.id, 'helper'), st = h.stages.filter(function (s) { return s[0] === stage; })[0] || h.stages[0];
    helper = { mod: m, h: h, stage: st[0], at: st[2], trail: [] };
    paintHelper(false);
  }
  function paintHelper(moved) {
    var p = helper, el = document.getElementById('helper'); if (!p || !el) return;
    var n = p.h.nodes[p.at], html = '<div class="seg seg--wide" role="group" aria-label="Stage">' + p.h.stages.map(function (s) {
      return '<label><input type="radio" name="hStage" value="' + esc(s[0]) + '"' + (s[0] === p.stage ? ' checked' : '') + '><span>' + esc(s[1]) + '</span></label>';
    }).join('') + '</div>';
    if (p.trail.length) html += '<ol class="htrail" aria-label="Your answers so far">' + p.trail.map(function (t, i) {
      return '<li><button type="button" data-hback="' + i + '"><span>' + esc(t.label) + '</span><strong>' + esc(t.ans) + '</strong></button></li>'; }).join('') + '</ol>';
    if (n.opts) {
      html += '<section class="card hnode"><p class="card__k">Question</p><h2 tabindex="-1">' + esc(n.q) + '</h2>' + (n.list ? '<ul>' + n.list.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '') +
        (n.hint ? '<p class="hnode__hint">' + rich(n.hint) + '</p>' : '') + '<div class="hnode__opts">' + n.opts.map(function (o, i) { return '<button type="button" class="btn" data-hopt="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div></section>';
    } else {
      html += '<section class="card hnode hnode--' + esc(n.tone || 'go') + '"><p class="card__k">' + (n.tone === 'warn' ? 'Act first' : n.tone === 'stop' ? 'Leave this module' : 'What to do') + '</p><h2 tabindex="-1">' + esc(n.title) + '</h2><ul>' + n.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' +
        (n.note ? '<div class="callout callout--upd"><p class="callout__title">Updated 2023</p>' + rich(n.note) + '</div>' : '') +
        (n.links ? '<p class="hnode__links">' + n.links.map(function (l) { return '<a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>'; }).join('') + '</p>' : '') +
        (n.next ? '<div class="hnode__opts">' + n.next.map(function (o, i) { return '<button type="button" class="btn btn--solid" data-hnext="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' : '') + '</section>';
    }
    if (p.trail.length) html += '<div class="card-nav"><button type="button" class="btn" data-hback="' + (p.trail.length - 1) + '">Back one step</button><button type="button" class="link-btn" data-hreset>Start again</button></div>';
    html += '<p class="muted">Learning aid that follows the order of the guide. Do not enter patient details; nothing here is saved.</p><p class="src">Source: ' + esc(p.h.source) + '.</p>';
    el.innerHTML = html;
    if (moved) { var h2 = el.querySelector('.hnode h2'); if (h2) h2.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' }); }
  }
  function stageOf(node) { var hit = helper.h.stages.filter(function (s) { return s[2] === node; })[0]; return hit ? hit[0] : helper.stage; }
  main.addEventListener('click', function (e) {
    var b = helper && e.target.closest ? e.target.closest('[data-hopt],[data-hnext],[data-hback],[data-hreset]') : null;
    if (!b || !b.closest('#helper')) return;
    var p = helper, n = p.h.nodes[p.at], o;
    if (b.hasAttribute('data-hreset')) { startHelper(p.mod, p.stage); paintHelper(true); return; }
    if (b.hasAttribute('data-hback')) { var k = +b.getAttribute('data-hback'), t = p.trail[k]; p.trail = p.trail.slice(0, k); p.at = t.node; p.stage = t.stage; }
    else {
      o = b.hasAttribute('data-hopt') ? n.opts[+b.getAttribute('data-hopt')] : n.next[+b.getAttribute('data-hnext')];
      p.trail.push({ node: p.at, stage: p.stage, label: n.short || n.title || n.q, ans: n.opts ? o[0] : 'Continue' });
      p.at = o[1]; p.stage = stageOf(o[1]);
    }
    paintHelper(true);
  });
  main.addEventListener('change', function (e) { if (helper && e.target.name === 'hStage') startHelper(helper.mod, e.target.value); });

  VIEWS.m = function (id, tab, arg) {
    var m = MG.mod(id); if (!m) return '<div class="wrap page"><div class="empty"><h2>Module not found</h2><p><a href="#/modules">See all modules</a></p></div></div>';
    if (!tab) tab = m.ready ? 'guide' : 'recs';
    var body = '';
    if (!m.ready && tab !== 'recs') tab = 'recs';
    if (tab === 'guide') body = guideHTML(id, part(id, 'guide'), !!((part(id, 'cards') || {}).cases || []).length);
    else if (tab === 'helper') body = part(id, 'helper') ? '<div id="helper" class="player helper"></div>' : '<div class="empty"><h2>No step helper</h2><p>This chapter has no assessment steps.</p></div>';
    else if (tab === 'hy') body = hyHTML(id);
    else if (tab === 'cards') body = cardsHTML(m, arg);
    else if (tab === 'quiz') body = arg ? '<p class="crumb crumb--in"><a href="#/m/' + id + '/quiz">' + icon('back', 'crumb__ico') + 'Quiz menu</a></p><div id="quiz" class="player"></div>' : quizMenu(m);
    else if (tab === 'recs') {
      var list = recsFor(m);
      body = (m.ready ? '' : '<div class="callout"><p class="callout__title">Study guide coming</p>The study guide, high yield, flashcards and assessment helper for this chapter arrive in a later update. The 2023 recommendations are ready now.</div>') +
        (list.length ? list.map(function (r) { return recCard(r); }).join('') + '<p class="src">Source: mhGAP guideline. Geneva: World Health Organization; 2023. Licence: CC BY-NC-SA 3.0 IGO.</p>' : '<div class="empty"><h2>No 2023 recommendations</h2><p>This chapter comes from the Intervention Guide only.</p></div>');
    }
    return '<div class="wrap page chap chap--' + esc(tab) + '">' + chapHead(m, tab) + body + '</div>';
  };
  AFTER.m = function (id, tab, arg) {
    var m = MG.mod(id); if (!m) return;
    if (!tab) tab = m.ready ? 'guide' : 'recs';
    var tb = document.querySelector('.tabbar [data-tab="modules"]'); if (tb) { tb.classList.add('is-active'); tb.setAttribute('aria-current', 'page'); }
    var ct = main.querySelector('.chaptabs'), ca = ct && ct.querySelector('.is-active');   // keep the open tab in view on phones
    if (ca) ct.scrollLeft = Math.max(0, ca.offsetLeft - ct.offsetLeft - (ct.clientWidth - ca.offsetWidth) / 2);
    document.title = m.title + ' — ' + (window.APP_META || {}).name;
    if (tab === 'guide' && m.ready) wireGuide(arg, id);
    else if (tab === 'helper' && part(id, 'helper')) startHelper(m, arg);
    else if (tab === 'hy') {
      main.querySelectorAll('input[name="hyHide"]').forEach(function (r) { r.addEventListener('change', function () { store.set('hyHide', r.value === '1'); route({ keepScroll: true }); }); });
      var hy = main.querySelector('.hy'); if (hy) hy.addEventListener('click', function (e) { var s = e.target.closest('strong'); if (s && hy.classList.contains('hy--hide')) s.classList.toggle('is-shown'); });
    }
    else if (tab === 'cards' && arg) {
      var cards = allCards(id, arg), due = cards.filter(function (x) { return isDue(x.key); }), fresh = cards.filter(function (x) { return !SRS[x.key]; }), later = cards.filter(function (x) { return SRS[x.key] && !isDue(x.key); });
      startPlayer(document.getElementById('player'), due.concat(fresh, later), { back: '#/m/' + id + '/cards', backLabel: 'Back to decks' });
    }
    else if (tab === 'quiz' && arg) {
      var cases = ((part(id, 'cards') || {}).cases || []).slice();
      quiz = { mod: m, mode: arg === 'pre' || arg === 'post' ? arg : 'practice', items: arg === 'practice' ? shuffle(cases) : cases.slice(0, 8), i: 0, right: 0, picked: null, order: null, missed: [] };
      paintQuiz();
    }
  };
  TITLES.m = 'Module';

  /* ---------- GRADE primer ---------- */
  VIEWS.grade = function () {
    return '<div class="wrap page chap chap--guide"><header class="page__head"><p class="eyebrow">Primer</p><h1>How to read a recommendation</h1><p>Strength, certainty of evidence, and how the 2023 guideline relates to the Intervention Guide.</p></header>' + guideHTML('grade', part('grade', 'guide'), false) + '</div>';
  };
  AFTER.grade = function (arg) { wireGuide(arg, null); };
  TITLES.grade = 'How to read a recommendation';

  /* ---------- Master Chart lookup ---------- */
  var chartState = { tab: 'common', q: '' };
  function chartList() {
    var q = chartState.q.trim().toLowerCase(), html = '';
    function mlink(id) { var m = MG.mod(id); return m ? '<a class="chip chip--link" href="#/m/' + m.id + '">' + esc(m.code) + '</a>' : ''; }
    if (chartState.tab === 'common') {
      MASTER.conditions.forEach(function (c) {
        var items = c.items.filter(function (x) { return !q || (x + ' ' + c.name).toLowerCase().indexOf(q) !== -1; });
        if (!items.length) return;
        html += '<section class="card chartc"><h2>' + esc(c.name) + ' ' + mlink(c.mod) + '</h2>' + (c.note ? '<p class="muted">' + esc(c.note) + '</p>' : '') + '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
      });
    } else {
      MASTER.emergencies.forEach(function (e) {
        if (q && (e.present + ' ' + e.consider.join(' ')).toLowerCase().indexOf(q) === -1) return;
        html += '<section class="card chartc chartc--em"><p>' + esc(e.present) + '</p>' + (e.consider.length ? '<p class="chartc__c"><span class="card__k">Consider</span> ' + esc(e.consider.join('; ')) + '</p>' : '') + '<p class="chartc__go"><span class="card__k">Go to</span> ' + e.go.map(mlink).join(' ') + '</p></section>';
      });
    }
    if (html) return html;
    var other = 0;
    if (q) {
      if (chartState.tab === 'common') MASTER.emergencies.forEach(function (e) { if ((e.present + ' ' + e.consider.join(' ')).toLowerCase().indexOf(q) !== -1) other++; });
      else MASTER.conditions.forEach(function (c) { c.items.forEach(function (x) { if ((x + ' ' + c.name).toLowerCase().indexOf(q) !== -1) other++; }); });
    }
    return '<div class="empty"><h2>No match here</h2><p>' + (other ? other + ' match' + (other === 1 ? '' : 'es') + ' under ' + (chartState.tab === 'common' ? 'Emergency presentations' : 'Common presentations') + '.' : 'Try a shorter word, such as "voices" or "pupils".') + '</p></div>';
  }
  VIEWS.chart = function (tab) {
    if (tab === 'emergency' || tab === 'common') chartState.tab = tab;
    return '<div class="wrap page"><header class="page__head"><h1>Master Chart lookup</h1><p>Type what you see, and find the module to open. Presentations show the need for assessment; they are not diagnoses.</p></header>' +
      '<div class="seg seg--wide"><label><input type="radio" name="chartTab" value="common"' + (chartState.tab === 'common' ? ' checked' : '') + '><span>Common</span></label><label><input type="radio" name="chartTab" value="emergency"' + (chartState.tab === 'emergency' ? ' checked' : '') + '><span>Emergency</span></label></div>' +
      '<label class="field field--wide"><span class="field__l">Presentation</span><input type="search" id="chart-q" placeholder="For example voices, convulsion, forgetful" value="' + esc(chartState.q) + '"></label>' +
      '<p><a href="#/emergency">What to do: open the Emergency cards</a></p>' +
      '<div id="chart-list">' + chartList() + '</div>' +
      '<div class="callout"><p class="callout__title">Rules</p><ol>' + MASTER.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></div>' +
      '<p class="src">Source: mhGAP Intervention Guide 2.0 (WHO, 2016), Master Chart, in the app\'s own words. <a href="#/m/mc">Open the Master Chart chapter</a></p></div>';
  };
  AFTER.chart = function () {
    function upd() { document.getElementById('chart-list').innerHTML = chartList(); }
    var q = document.getElementById('chart-q'); q.addEventListener('input', function () { chartState.q = q.value; upd(); });
    main.querySelectorAll('input[name="chartTab"]').forEach(function (r) { r.addEventListener('change', function () { chartState.tab = r.value; upd(); }); });
  };
  TITLES.chart = 'Master Chart lookup';

  /* ---------- emergency cards: every step is read from the chapter files (see data/emergency.js) ---------- */
  var EMERG = window.MG_EMERGENCY || [];
  function emSection(ref) { return ((part(ref[0], 'guide') || {}).sections || []).filter(function (s) { return s.id === ref[1]; })[0]; }
  function emPick(p) {   // -> { title, items, note } or null when a pointer is broken
    if (Array.isArray(p)) {
      var n = ((part(p[0], 'helper') || {}).nodes || {})[p[1]];
      return n && n.items ? { title: p[2] || n.title, items: n.items, note: n.note } : null;
    }
    if (p.text) return { items: [p.text] };
    if (p.chart) {
      var e = MASTER.emergencies.filter(function (x) { return x.consider.join(' ').indexOf(p.chart) !== -1; })[0];
      return e ? { items: [e.present] } : null;
    }
    if (p.row) {
      var rs = emSection(p.row), hit = null;
      ((rs && rs.body) || []).forEach(function (b) { if (b.table) b.table.rows.forEach(function (r) { if (!hit && r[0].indexOf(p.row[2]) !== -1) hit = r[1]; }); });
      return hit ? { items: [hit] } : null;
    }
    var sec = emSection(p.sec), body = (sec && sec.body) || [];
    if (p.has) { var t = body.filter(function (b) { return typeof b === 'string' && plain(b).indexOf(p.has) !== -1; })[0]; return t ? { title: p.title, items: [t] } : null; }
    var l = body.filter(function (b) { return b.ul; })[p.list];
    if (l && p.item != null) return l.ul[p.item] ? { title: p.title, items: [l.ul[p.item]] } : null;
    return l ? { title: p.title, items: l.ul } : null;
  }
  window.MG_EMPICK = emPick;   // used by the content check
  function emText(c) { return [c.see].concat(c.parts).map(function (p) { var x = emPick(p); return x ? (x.title || '') + ' ' + x.items.map(plain).join(' ') : ''; }).join(' ') + ' ' + (c.first || ''); }
  function emCard(c, open) {
    var m = MG.mod(c.mod), see = emPick(c.see), li = function (x) { return '<li>' + R(x) + '</li>'; };
    return '<details class="card emcard" id="em-' + esc(c.id) + '" data-open="emergency/' + esc(c.id) + '"' + (open ? ' open' : '') + '><summary><span class="emcard__t">' + esc(c.title) + '</span><span class="chip">' + esc(m.code) + '</span></summary><div class="emcard__b">' +
      (see ? '<div class="emcard__see"><p class="card__k">Look for</p>' + (see.items.length > 1 ? '<ul>' + see.items.map(li).join('') + '</ul>' : '<p>' + R(see.items[0]) + '</p>') + '</div>' : '') +
      (c.first ? '<div class="callout callout--caution emcard__first"><p class="callout__title">Check first</p>' + R(c.first) + '</div>' : '') +
      c.parts.map(function (p) {
        var x = emPick(p); if (!x) return '';
        return '<section><h3>' + esc(x.title) + '</h3>' + (x.items.length > 1 ? '<ul>' + x.items.map(li).join('') + '</ul>' : '<p>' + R(x.items[0]) + '</p>') + (x.note ? '<div class="callout callout--upd"><p class="callout__title">Updated 2023</p>' + R(x.note) + '</div>' : '') + '</section>';
      }).join('') +
      '<p class="hnode__links"><a href="#/m/' + m.id + '/guide/' + esc(c.section) + '">Read the section</a><a href="#/m/' + m.id + '/helper">Open the step helper</a></p><p>' + markBtn('#/emergency/' + c.id, c.title, 'Emergency cards', true) + '</p></div></details>';
  }
  VIEWS.emergency = function (id) {
    var op = openSet('emergency', id);
    return '<div class="wrap page empage"><header class="page__head"><h1>Emergency cards</h1><p>Tap a card to open it. The steps and doses are read from the chapters, so they always match.</p></header>' +
      '<div class="callout callout--caution"><p class="callout__title">For study</p>Confirm every dose against your hospital\'s protocol and current labelling. Start with airway, breathing and circulation.</div>' +
      EMERG.map(function (g) { return '<h2 class="sub">' + esc(g.group) + '</h2><div class="emgroup">' + g.cards.map(function (c) { return emCard(c, op[c.id]); }).join('') +
        (g.hotlines ? '<details class="card emcard" id="em-hotlines" data-open="emergency/hotlines"' + (op.hotlines ? ' open' : '') + '><summary><span class="emcard__t">Crisis hotlines (Philippines)</span></summary><div class="emcard__b">' + hotlines() + '</div></details>' : '') + '</div>'; }).join('') +
      '<p class="src">Source: mhGAP Intervention Guide 2.0 (WHO, 2016), in the app\'s own words, with 2023 guideline updates marked. <a href="#/chart/emergency">Emergency presentations in the Master Chart</a></p></div>';
  };
  AFTER.emergency = function (id) { var t = id && !window.MG_BACK && document.getElementById('em-' + id); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 60); };
  TITLES.emergency = 'Emergency cards';

  /* ---------- glossary ---------- */
  var glQ = '';
  function glossList() {
    var q = glQ.trim().toLowerCase();
    var g = GLOSS.filter(function (x) { return !q || (x.term + ' ' + (x.aka || []).join(' ') + ' ' + x.def).toLowerCase().indexOf(q) !== -1; });
    var a = ABBR.filter(function (x) { return !q || (x.abbr + ' ' + x.full).toLowerCase().indexOf(q) !== -1; });
    return (g.length ? '<h2 class="sub">Terms <span class="muted">' + g.length + '</span></h2><dl class="gloss">' + g.map(function (x) { return '<div class="gloss__i"><dt>' + esc(x.term) + (x.aka && x.aka.length ? ' <span class="muted">(' + esc(x.aka.join(', ')) + ')</span>' : '') + '</dt><dd>' + esc(x.def) + '</dd></div>'; }).join('') + '</dl>' : '') +
      (a.length ? '<h2 class="sub">Abbreviations <span class="muted">' + a.length + '</span></h2><dl class="gloss gloss--abbr">' + a.map(function (x) { return '<div class="gloss__i"><dt>' + esc(x.abbr) + '</dt><dd>' + esc(x.full) + '</dd></div>'; }).join('') + '</dl>' : '') +
      (!g.length && !a.length ? '<div class="empty"><h2>No match</h2><p>Try another word.</p></div>' : '');
  }
  VIEWS.glossary = function () {
    return '<div class="wrap page"><header class="page__head"><h1>Glossary</h1><p>The guideline\'s glossary and abbreviations, with more terms from the 2016 guide. Terms with a dotted underline in the study guides open their definition when tapped.</p></header>' +
      '<label class="field field--wide"><span class="field__l">Find a term</span><input type="search" id="gl-q" placeholder="For example akathisia" value="' + esc(glQ) + '"></label>' +
      '<div class="setting"><span class="setting__l">Tap to define in study guides</span><div class="seg"><label><input type="radio" name="glossTap" value="1"' + (glossOn() ? ' checked' : '') + '><span>On</span></label><label><input type="radio" name="glossTap" value="0"' + (glossOn() ? '' : ' checked') + '><span>Off</span></label></div></div>' +
      '<div id="gl-list">' + glossList() + '</div>' +
      '<p class="src">Source: mhGAP guideline (WHO, 2023), Glossary and Abbreviations, lightly edited. Licence: CC BY-NC-SA 3.0 IGO. ' + GLOSS.filter(function (x) { return x.src === '2016'; }).length + ' more terms follow the 2016 Intervention Guide, in the app\'s own words.</p></div>';
  };
  AFTER.glossary = function () {
    var q = document.getElementById('gl-q'); q.addEventListener('input', function () { glQ = q.value; document.getElementById('gl-list').innerHTML = glossList(); });
    main.querySelectorAll('input[name="glossTap"]').forEach(function (r) { r.addEventListener('change', function () { store.set('glossTap', r.value === '1'); }); });
  };
  TITLES.glossary = 'Glossary';

  /* ---------- sources and licence ---------- */
  VIEWS.sources = function () {
    return '<div class="wrap page prose"><header class="page__head"><h1>Sources and licence</h1><p>Where the content comes from, and the terms it is shared under.</p></header>' +
      '<div class="card"><p class="card__k">mhGAP guideline, 2023</p><p>Mental Health Gap Action Programme (mhGAP) guideline for mental, neurological and substance use disorders. Geneva: World Health Organization; 2023. Licence: <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/igo" rel="noopener">CC BY-NC-SA 3.0 IGO</a>.</p><p>The Recommendations screen quotes the guideline\'s summary table. The glossary and abbreviations are lightly edited from the guideline; the terms that only the 2016 guide defines are in the app\'s own words. The primer on reading a recommendation summarizes its methods chapter.</p></div>' +
      '<div class="card"><p class="card__k">mhGAP Intervention Guide 2.0, 2016</p><p>mhGAP intervention guide for mental, neurological and substance use disorders in non-specialized health settings, version 2.0. Geneva: World Health Organization; 2016.</p><p>The chapter study guides, high-yield lists, flashcards, cases and the Master Chart lookup are study notes on this guide, written in the app\'s own words. No pages or figures are reproduced. Read the guide itself for the full algorithms.</p></div>' +
      '<div class="card"><p class="card__k">Checks on doses</p><p>These are used only where a dose printed in the 2016 guide is in doubt or differs from other guides, and are named beside it.</p><ul><li>mhGAP intervention guide, version 1.0. Geneva: World Health Organization; 2010. Pages 32 and 38. <a href="https://www.cfpc.ca/CFPC/media/Resources/Mental-Health/WHO-mhGAP-intervention-guide.pdf" rel="noopener">Read the 2010 guide</a></li><li>Médecins Sans Frontières. Essential drugs: glucose 50% injectable. Not WHO text. <a href="https://medicalguidelines.msf.org/en/viewport/EssDr/english/glucose-50-dextrose-50-injectable-16682746.html" rel="noopener">Read the MSF page</a></li><li>Pocket book of hospital care for children, second edition. Geneva: World Health Organization; 2013. Chapter 1, chart 9: rectal and i.v. diazepam. Not mhGAP text. <a href="https://www.ncbi.nlm.nih.gov/books/NBK154450/" rel="noopener">Read the chapter</a></li><li>Médecins Sans Frontières. Essential drugs: diazepam injectable. Not WHO text. <a href="https://medicalguidelines.msf.org/en/viewport/EssDr/english/diazepam-solution-16682644.html" rel="noopener">Read the MSF page</a></li><li>Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. American Epilepsy Society. Epilepsy Curr. 2016;16(1):48-61. Not WHO text. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4749120/" rel="noopener">Read the guideline</a></li></ul><p>Checked 24 December 2026.</p></div>' +
      '<div class="card"><p class="card__k">Terms</p><ul><li>This is an adaptation made for study. It was not created by the World Health Organization, and WHO does not endorse this app, its author or any organization, product or service.</li><li>The app is free and non-commercial.</li><li>Content adapted from the 2023 guideline is shared under the same licence, CC BY-NC-SA 3.0 IGO.</li><li>Where the 2016 guide and the 2023 guideline differ, the app shows the 2023 recommendation and marks it "Updated 2023".</li></ul></div>' +
      '<div class="card"><p class="card__k">Clinical use</p><p>This is a study aid, not a clinical protocol. Confirm doses and indications against current national guidance and product labelling, and follow your hospital\'s policies.</p></div></div>';
  };
  TITLES.sources = 'Sources and licence';

  /* ---------- home ---------- */
  window.RESUME = function () {
    var l = store.get('last', null), m = l && MG.mod(l.id);
    if (m) return { href: '#/m/' + m.id + '/guide/' + l.sec, title: m.title, meta: 'Section: ' + l.title };
    var first = readyMods()[0];
    return first ? { href: '#/m/' + first.id, title: first.title, meta: 'Start with chapter ' + first.n } : null;
  };
  var baseHome = VIEWS.home, baseAfterHome = AFTER.home;
  VIEWS.home = function () {
    var html = baseHome(), q = reviewQueue(), pool = RECS.filter(function (r) { return r.strength; }), r = pool[today() % pool.length];
    var pair = '<div class="pair"><a class="mini" href="#/review"><span class="mini__k">Today\'s review</span><span class="mini__n">' + q.queue.length + '</span><span class="mini__m">' + q.due.length + ' due, ' + q.fresh.length + ' new</span></a>' +
      (r ? '<a class="mini" href="#/recs/' + esc(r.id) + '"><span class="mini__k">Recommendation of the day</span><span class="mini__t">' + esc(r.id) + ' · ' + esc(r.strength) + '</span><span class="mini__m">' + esc(plain(r.text).split('\n')[0].slice(0, 110)) + (r.text.length > 110 ? '…' : '') + '</span></a>' : '') + '</div>';
    return html.replace('<div class="hubs">', pair + '<div class="hubs">');
  };
  AFTER.home = function () { if (baseAfterHome) baseAfterHome(); };

  /* ---------- cross-chapter screens (js/tools.js) ---------- */
  var tools = window.MG_TOOLS ? window.MG_TOOLS(api, { part: part, plain: plain, R: R, block: block, shuffle: shuffle, today: today, allCards: allCards, readyMods: readyMods, recsFor: recsFor, recCard: recCard,
    startPlayer: startPlayer, marks: marks, setMark: setMark, markBtn: markBtn, mistakes: mistakes, logAnswer: logAnswer, openSet: openSet }) : { study: [], reference: [] };

  /* ---------- navigation ---------- */
  var at = 1;
  for (var i = 0; i < NAV.length; i++) if (NAV[i].href === '#/example') { NAV.splice(i, 1); break; }
  [
    { label: 'Modules', href: '#/modules', icon: 'book', group: 'Study', meta: function () { return readyMods().length + ' of ' + MG.mods.length + ' chapters ready'; } },
    { label: 'Daily review', href: '#/review', icon: 'cards', group: 'Study', meta: function () { var q = reviewQueue(); return q.due.length + ' due, ' + q.fresh.length + ' new'; } },
  ].concat(tools.study, tools.reference.slice(0, 4), [
    { label: 'Recommendations', href: '#/recs', icon: 'check', group: 'Reference', meta: RECS.length + ' entries, 2023' },
    { label: 'Emergency cards', href: '#/emergency', icon: 'alert', group: 'Reference', meta: EMERG.reduce(function (n, g) { return n + g.cards.length; }, 0) + ' cards, steps and doses' },
  ], tools.reference.slice(4), [
    { label: 'Master Chart lookup', href: '#/chart', icon: 'chart', group: 'Reference', meta: 'Presentation to module' },
    { label: 'Emergency presentations', href: '#/chart/emergency', icon: 'chart', group: 'Reference', tile: false },
    { label: 'How to read a recommendation', href: '#/grade', icon: 'scale', group: 'Reference', meta: 'Strong, conditional, GRADE' },
    { label: 'Glossary', href: '#/glossary', icon: 'az', group: 'Reference', meta: GLOSS.length + ' terms' },
    { label: 'Sources and licence', href: '#/sources', icon: 'external', group: 'App', tile: false }
  ]).forEach(function (n) { NAV.splice(at++, 0, n); });
  // keep "Sources and licence" after What's new and About
  (function () { var k = -1; for (var j = 0; j < NAV.length; j++) if (NAV[j].href === '#/sources') k = j; if (k > -1) NAV.push(NAV.splice(k, 1)[0]); })();
  api.NAV_GROUPS.Study = 'nav.study'; api.NAV_GROUPS.Reference = 'nav.reference';

  /* ---------- search index ---------- */
  MG.mods.forEach(function (m) {
    if (!m.ready) { SEARCH_INDEX.push({ title: m.title, text: m.blurb, href: '#/m/' + m.id, kind: 'Module' }); return; }
    var g = part(m.id, 'guide'), c = part(m.id, 'cards') || {};
    SEARCH_INDEX.push({ title: m.title, text: m.blurb + ' ' + g.objectives.join(' '), href: '#/m/' + m.id, kind: 'Module' });
    g.sections.forEach(function (s) { SEARCH_INDEX.push({ title: s.title, text: s.body.map(blockText).join(' '), href: '#/m/' + m.id + '/guide/' + s.id, kind: m.code + ' guide' }); });
    var hp = part(m.id, 'helper');
    if (hp) SEARCH_INDEX.push({ title: m.title + ': step helper', text: Object.keys(hp.nodes).map(function (k) { var n = hp.nodes[k]; return (n.q || n.title) + ' ' + (n.list || n.items || []).map(plain).join(' '); }).join(' '), href: '#/m/' + m.id + '/helper', kind: 'Step helper' });
    (part(m.id, 'highyield') || []).forEach(function (h) { SEARCH_INDEX.push({ title: m.code + ' high yield: ' + h.h, text: h.items.map(plain).join(' '), href: '#/m/' + m.id + '/hy', kind: 'High yield' }); });
    DECKS.forEach(function (d) { (c[d[0]] || []).forEach(function (x) { SEARCH_INDEX.push({ title: x.q, text: (x.a || '') + ' ' + (x.why || '') + ' ' + (x.choices || []).join(' '), href: '#/m/' + m.id + '/cards/' + d[0], kind: 'Flashcard' }); }); });
  });
  (part('grade', 'guide').sections || []).forEach(function (s) { SEARCH_INDEX.push({ title: s.title, text: s.body.map(blockText).join(' '), href: '#/grade/' + s.id, kind: 'Primer' }); });
  RECS.forEach(function (r) { SEARCH_INDEX.push({ title: r.id + ' · ' + (REC_MODS[r.mod] || r.mod), text: r.text.replace(/\n/g, ' ') + ' ' + r.grade, href: '#/recs/' + r.id, kind: 'Recommendation' }); });
  MASTER.conditions.forEach(function (c) { SEARCH_INDEX.push({ title: 'Master Chart: ' + c.name, text: c.items.join(' '), href: '#/chart/common', kind: 'Master Chart' }); });
  MASTER.emergencies.forEach(function (e) { SEARCH_INDEX.push({ title: 'Emergency: ' + (e.consider.join(', ') || 'Agitated or aggressive behaviour'), text: e.present, href: '#/chart/emergency', kind: 'Emergency' }); });
  EMERG.forEach(function (g) { g.cards.forEach(function (c) { SEARCH_INDEX.push({ title: 'Emergency card: ' + c.title, text: emText(c), href: '#/emergency/' + c.id, kind: 'Emergency card' }); }); });
  GLOSS.forEach(function (g) { SEARCH_INDEX.push({ title: g.term, text: (g.aka || []).join(' ') + ' ' + g.def, href: '#/glossary', kind: 'Glossary' }); });
  ABBR.forEach(function (a) { SEARCH_INDEX.push({ title: a.abbr, text: a.full, href: '#/glossary', kind: 'Abbreviation' }); });

  /* ---------- Display sheet: where the section list goes on wide screens ---------- */
  var wideQ = window.matchMedia('(min-width:1100px) and (orientation:landscape),(min-width:1280px)');
  function applySecNav() { var v = store.get('secNav', 'side'); if (v === 'bar') document.documentElement.setAttribute('data-secnav', 'bar'); else document.documentElement.removeAttribute('data-secnav'); }
  applySecNav();
  window.MG_DISPLAY_EXTRA = function () {
    if (!wideQ.matches) return '';
    var v = store.get('secNav', 'side');
    return '<p class="text-size-panel__title">Section list</p><div class="seg"><label><input type="radio" name="secNav" value="side"' + (v !== 'bar' ? ' checked' : '') + '><span>Beside the text</span></label><label><input type="radio" name="secNav" value="bar"' + (v === 'bar' ? ' checked' : '') + '><span>Drop-down bar</span></label></div>';
  };
  window.MG_DISPLAY_CHANGE = function (name, value) { if (name === 'secNav') { if (value === 'bar') store.set('secNav', 'bar'); else store.del('secNav'); applySecNav(); } };
};
