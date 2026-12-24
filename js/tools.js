/* MH Gap Study - cross-chapter screens: board-style exam, mistakes, bookmarks, medicines table,
   psychosocial library, here or refer, first-line helper, what changed, nurse handouts.
   study.js calls window.MG_TOOLS(api, h) once and adds the returned nav entries and search rows.
   Content: data/tools.js, plus tables read straight from the chapter files. */
window.MG_TOOLS = function (api, h) {
  'use strict';
  var VIEWS = api.VIEWS, AFTER = api.AFTER, TITLES = api.TITLES, store = api.store, esc = api.esc, rich = api.rich, icon = api.icon, crumb = api.crumb, route = api.route;
  var MG = window.MG, RECS = window.MG_RECS || [], main = document.getElementById('main');
  var MEDS = window.MG_MEDS || [], PSS = window.MG_PSYCHOSOCIAL || [], REFER = window.MG_REFER || [], FIRST = window.MG_FIRSTLINE || [], HAND = window.MG_HANDOUTS || [];
  var plain = h.plain, R = h.R, markBtn = h.markBtn;

  api.ICONS.clip = '<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 4.5V3h6v1.5M8.5 11l2 2 4-4M8.5 16.5h7"/>';
  api.ICONS.pill = '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.4 9l5.2 6"/>';
  api.ICONS.fork = '<path d="M12 21v-7M12 14L5 7M12 14l7-7M5 12V7h5M19 12V7h-5"/>';
  api.ICONS.one = '<circle cx="12" cy="12" r="8.5"/><path d="M10 9.5l2.2-1.5V16"/>';
  api.ICONS.change = '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 3v5h-5M4 21v-5h5"/>';
  api.ICONS.mark = '<path d="M7 3.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V4.5a1 1 0 0 1 1-1z"/>';
  api.ICONS.redo = '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>';

  function sec(id, s) { return ((h.part(id, 'guide') || {}).sections || []).filter(function (x) { return x.id === s; })[0]; }
  function secLink(id, s, label) { return '<a href="#/m/' + id + '/guide/' + s + '">' + esc(label) + '</a>'; }
  function chapName(id) { var m = MG.mod(id); return 'Chapter ' + m.n + ', ' + m.code; }
  function rec(id) { return RECS.filter(function (r) { return r.id === id; })[0]; }
  function recLink(id) { return '<a class="chip chip--link" href="#/recs/' + esc(id) + '">' + esc(id) + '</a>'; }
  function head(t, p, eyebrow) { return '<header class="page__head">' + (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + '</p>' : '') + '<h1>' + esc(t) + '</h1><p>' + p + '</p></header>'; }
  function openDeep(id) { var t = id && !window.MG_BACK && document.getElementById(id); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 60); }
  function refocus(sel, i) { var a = main.querySelectorAll(sel); (a[Math.min(i, a.length - 1)] || main).focus({ preventScroll: true }); }
  var SRC16 = 'mhGAP Intervention Guide 2.0 (WHO, 2016), in the app\'s own words, with the 2023 mhGAP guideline';

  /* ---------- board-style exam ----------
     examRun: the exam in progress { k: card keys, o: choice orders, p: picks, f: flags, i, timed, end, start }
     exams: past scores, newest first; examLast: { k, p, used } for the review after a reload */
  var SECS = 90, ticker = null, examSet = { n: 20, timed: true, mods: {} }, askEnd = false, mapOpen = null;
  function pool() { return h.allCards(null, 'cases'); }
  function byKey(k) { return h.allCards().filter(function (x) { return x.key === k; })[0]; }
  function list(k) { var a = store.get(k, []); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x === 'object'; }) : []; }
  function lastExam() { var l = store.get('examLast', null); return l && Array.isArray(l.k) && Array.isArray(l.p) ? l : null; }
  function run() {   // drop only the questions that no longer exist after an update
    var r = store.get('examRun', null); if (!r || !['k', 'o', 'p', 'f'].every(function (n) { return Array.isArray(r[n]); }) || !r.start) return null;
    var map = {}; pool().forEach(function (x) { map[x.key] = x; });
    var keep = r.k.map(function (_, i) { return i; }).filter(function (i) { var x = map[r.k[i]]; return x && Array.isArray(r.o[i]) && r.o[i].length === x.c.choices.length; });
    if (!keep.length) { store.del('examRun'); return null; }
    ['k', 'o', 'p', 'f'].forEach(function (n) { var a = r[n]; r[n] = keep.map(function (i) { return a[i] == null ? null : a[i]; }); });
    r.i = Math.min(r.k.length - 1, Math.max(0, +r.i || 0));
    r.items = r.k.map(function (k) { return map[k]; });
    return r;
  }
  function saveRun(r) { store.set('examRun', { k: r.k, o: r.o, p: r.p, f: r.f, i: r.i, timed: r.timed, end: r.end, start: r.start }); }
  function clock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), hh = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (hh ? hh + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s % 60 < 10 ? '0' : '') + s % 60; }
  function startExam() {
    var chosen = Object.keys(examSet.mods), all = pool().filter(function (x) { return !chosen.length || examSet.mods[x.mod.id]; });
    // spread the questions over the chapters: one from each in turn, then shuffle
    var by = {}, ids = [], pick = [];
    h.shuffle(all).forEach(function (x) { if (!by[x.mod.id]) { by[x.mod.id] = []; ids.push(x.mod.id); } by[x.mod.id].push(x); });
    var n = Math.min(examSet.n || all.length, all.length);
    while (pick.length < n) for (var i = 0; i < ids.length && pick.length < n; i++) if (by[ids[i]].length) pick.push(by[ids[i]].pop());
    pick = h.shuffle(pick);
    var now = Date.now();
    saveRun({ k: pick.map(function (x) { return x.key; }), o: pick.map(function (x) { return h.shuffle(x.c.choices.map(function (_, k) { return k; })); }),
      p: pick.map(function () { return null; }), f: pick.map(function () { return 0; }), i: 0, timed: examSet.timed, start: now, end: examSet.timed ? now + n * SECS * 1000 : 0 });
    askEnd = false;
  }
  function finishExam(late) {
    var r = run(); if (!r) return;
    var right = 0, ch = {};
    r.items.forEach(function (x, i) {
      var ok = r.p[i] === x.c.answer, c = ch[x.mod.id] = ch[x.mod.id] || [0, 0];
      c[1]++; if (ok) { right++; c[0]++; }
      h.logAnswer(x.key, ok);
    });
    var used = Math.round((Math.min(Date.now(), r.end || Infinity) - r.start) / 1000);
    var past = list('exams');
    past.unshift({ d: h.today(), r: right, n: r.k.length, timed: r.timed ? 1 : 0, used: used, ch: ch });
    store.set('exams', past.slice(0, 20));
    store.set('examLast', { k: r.k, p: r.p, used: used, timed: r.timed ? 1 : 0, late: late ? 1 : 0 });
    store.del('examRun'); askEnd = false;
    try { history.replaceState(history.state, '', '#/exam/result'); route(); } catch (e) { location.hash = '#/exam/result'; }   // so Back does not reopen the finished exam
  }
  function dayText(d) { return new Date(d * 86400000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }); }
  function examSetup() {
    var r = run(), past = list('exams'), total = pool(), mods = h.readyMods(), nChosen = Object.keys(examSet.mods).length;
    var avail = total.filter(function (x) { return !nChosen || examSet.mods[x.mod.id]; }).length;
    var n = Math.min(examSet.n || avail, avail);
    function seg(name, opts, cur) { return '<div class="seg">' + opts.map(function (o) { return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(cur) === String(o[0]) ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div>'; }
    return '<div class="wrap page">' + head('Board-style exam', 'Clinical cases from all chapters, mixed. Answers are shown only at the end.') +
      (r ? '<div class="card"><p class="card__k">Exam in progress</p><p>Question ' + (r.i + 1) + ' of ' + r.k.length + (r.timed ? ', ' + (r.end > Date.now() ? clock(r.end - Date.now()) + ' left' : 'time is up') : ', untimed') + '.</p><p><a class="btn btn--solid" href="#/exam/run">Continue</a> <button type="button" class="link-btn" data-exam-drop>Discard it</button></p></div>' : '') +
      '<div class="setting"><span class="setting__l">Questions</span>' + seg('exN', [[10, '10'], [20, '20'], [50, '50'], [0, 'All']], examSet.n) + '</div>' +
      '<div class="setting"><span class="setting__l">Time</span>' + seg('exT', [[1, 'Timed'], [0, 'Untimed']], examSet.timed ? 1 : 0) + '</div>' +
      '<fieldset class="xmods"><legend class="setting__l">Chapters</legend><p class="muted">Leave all unticked to use every chapter.</p><div class="filters">' + mods.map(function (m) {
        return '<label class="xmod"><input type="checkbox" name="exM" value="' + m.id + '"' + (examSet.mods[m.id] ? ' checked' : '') + '><span title="' + esc(m.title) + '">' + esc(m.code) + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<p id="ex-sum">' + n + ' question' + (n === 1 ? '' : 's') + (examSet.timed ? ', ' + Math.round(n * SECS / 60) + ' minutes (1.5 minutes each)' : ', no time limit') + '.</p>' +
      '<p><button type="button" class="btn btn--solid" data-exam-start>' + (r ? 'Start a new exam' : 'Start') + '</button></p>' +
      (past.length ? '<h2 class="sub">Past exams</h2><div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Score</th><th scope="col">Time</th></tr></thead><tbody>' + past.slice(0, 10).map(function (e) {
        return '<tr><td>' + esc(dayText(e.d)) + '</td><td><strong>' + e.r + ' of ' + e.n + '</strong> (' + Math.round(e.r / e.n * 100) + '%)</td><td>' + clock(e.used * 1000) + (e.timed ? '' : ', untimed') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        (lastExam() ? '<p><a href="#/exam/result">Review the last exam</a></p>' : '') : '') +
      '<p class="muted">The cases are the same ones as in the chapter quizzes. This is practice, not a sample of a real board exam. Wrong answers go to <a href="#/mistakes">Mistakes</a>.</p></div>';
  }
  function examRunHTML() {
    var r = run(); if (!r) return '';
    var x = r.items[r.i], n = r.k.length, done = r.p.filter(function (p) { return p != null; }).length, left = n - done;
    return '<div class="tally"><span>Question ' + (r.i + 1) + ' of ' + n + '</span><span class="tally__bar"><span class="tally__known" style="width:' + Math.round(done / n * 100) + '%"></span></span>' + (r.timed ? '<span class="xclock" id="ex-clock" role="timer" aria-label="Time left">' + clock(r.end - Date.now()) + '</span>' : '') + '</div>' +
      '<div class="face"><p class="face__q" tabindex="-1">' + esc(x.c.q) + '</p><ol class="choices">' + r.o[r.i].map(function (k, j) {
        return '<li><button type="button" class="choice' + (r.p[r.i] === k ? ' is-picked' : '') + '" aria-pressed="' + (r.p[r.i] === k) + '" data-xpick="' + k + '"><span class="choice__key">' + String.fromCharCode(65 + j) + '</span><span>' + esc(x.c.choices[k]) + '</span></button></li>'; }).join('') + '</ol></div>' +
      '<div class="card-nav xnav"><button type="button" class="btn" data-xgo="' + (r.i - 1) + '"' + (r.i ? '' : ' disabled') + '>Previous</button><button type="button" class="btn" data-xflag aria-pressed="' + !!r.f[r.i] + '">' + (r.f[r.i] ? 'Flagged' : 'Flag') + '</button>' +
      (r.i + 1 < n ? '<button type="button" class="btn btn--solid" data-xgo="' + (r.i + 1) + '">Next</button>' : '<button type="button" class="btn btn--solid" data-xend>Finish</button>') + '</div>' +
      (askEnd ? '<div class="callout callout--caution" role="alert"><p class="callout__title">Finish the exam?</p>' + (left ? left + ' question' + (left === 1 ? ' has' : 's have') + ' no answer and will count as wrong. ' : 'Every question is answered. ') + '<p><button type="button" class="btn btn--solid" data-xyes>Finish and see the score</button> <button type="button" class="btn" data-xno>Keep going</button></p></div>' : '') +
      '<details class="xmap"' + ((mapOpen == null ? window.matchMedia('(min-width:721px)').matches : mapOpen) ? ' open' : '') + '><summary>All questions: ' + done + ' answered' + (r.f.some(Boolean) ? ', ' + r.f.filter(Boolean).length + ' flagged' : '') + '</summary><div class="xmap__g">' + r.k.map(function (_, i) {
        return '<button type="button" data-xgo="' + i + '" class="xq' + (r.p[i] != null ? ' is-done' : '') + (r.f[i] ? ' is-flag' : '') + (i === r.i ? ' is-here' : '') + '"' + (i === r.i ? ' aria-current="true"' : '') + ' aria-label="Question ' + (i + 1) + (r.p[i] != null ? ', answered' : ', not answered') + (r.f[i] ? ', flagged' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div></details>' +
      (r.i + 1 < n && !askEnd ? '<p><button type="button" class="link-btn" data-xend>Finish now</button></p>' : '');
  }
  function examResult() {
    var last = lastExam(); if (!last) return '<div class="empty"><h2>No exam yet</h2><p><a href="#/exam">Set up an exam</a></p></div>';
    var map = {}; pool().forEach(function (x) { map[x.key] = x; });
    var rows = last.k.map(function (k, i) { return { x: map[k], p: last.p[i] }; }).filter(function (r) { return r.x; });
    var right = rows.filter(function (r) { return r.p === r.x.c.answer; }).length, ch = {}, order = [];
    rows.forEach(function (r) { var id = r.x.mod.id; if (!ch[id]) { ch[id] = [0, 0]; order.push(r.x.mod); } ch[id][1]++; if (r.p === r.x.c.answer) ch[id][0]++; });
    order.sort(function (a, b) { return ch[a.id][0] / ch[a.id][1] - ch[b.id][0] / ch[b.id][1] || a.n - b.n; });
    function item(r) {
      var c = r.x.c, ok = r.p === c.answer;
      return '<details class="check xrev' + (ok ? ' is-right' : ' is-wrong') + '"' + (ok ? '' : ' open') + '><summary>' + esc(c.q) + '</summary><p>' + (ok ? '<strong>Correct:</strong> ' : '<strong>Your answer:</strong> ' + (r.p == null ? 'none' : esc(c.choices[r.p])) + '</p><p><strong>Correct answer:</strong> ') + esc(c.choices[c.answer]) + '</p><p>' + esc(c.why) + '</p><p><a href="#/m/' + r.x.mod.id + '">' + esc(r.x.mod.title) + '</a></p></details>';
    }
    var wrong = rows.filter(function (r) { return r.p !== r.x.c.answer; }), good = rows.filter(function (r) { return r.p === r.x.c.answer; });
    return crumb('#/exam', 'Board-style exam') + '<div class="card done-card"><p class="card__k">' + (last.late ? 'Time is up' : 'Finished') + '</p><h1>' + right + ' of ' + rows.length + '</h1><p>' + Math.round(right / rows.length * 100) + '%, in ' + clock(last.used * 1000) + (last.timed ? '' : ', untimed') + '.</p><p><a class="btn btn--solid" href="#/exam">New exam</a> <a class="btn" href="#/mistakes">Mistakes</a></p></div>' +
      '<h2 class="sub">By chapter, weakest first</h2><div class="rows">' + order.map(function (m) { var c = ch[m.id]; return '<a class="row modrow" href="#/m/' + m.id + '"><span class="row__num">' + m.n + '</span><span class="modrow__b"><span class="modrow__t">' + esc(m.title) + '</span><span class="meter__bar"><span style="width:' + Math.round(c[0] / c[1] * 100) + '%"></span></span></span><strong>' + c[0] + ' of ' + c[1] + '</strong></a>'; }).join('') + '</div>' +
      (wrong.length ? '<h2 class="sub">Review: missed <span class="muted">' + wrong.length + '</span></h2><div class="checks">' + wrong.map(item).join('') + '</div>' : '') +
      (good.length ? '<h2 class="sub">Review: correct <span class="muted">' + good.length + '</span></h2><div class="checks">' + good.map(item).join('') + '</div>' : '');
  }
  VIEWS.exam = function (tab) {
    if (tab === 'run') return '<div class="wrap page">' + crumb('#/exam', 'Leave (the exam is kept)') + '<h1 class="sr-only">Exam</h1><div id="exam" class="player">' + (examRunHTML() || '<div class="empty"><h2>No exam in progress</h2><p><a href="#/exam">Set up an exam</a></p></div>') + '</div></div>';
    if (tab === 'result') return '<div class="wrap page">' + examResult() + '</div>';
    return examSetup();
  };
  function paintExam() { var el = document.getElementById('exam'); if (el) el.innerHTML = examRunHTML(); }
  AFTER.exam = function (tab) {
    clearInterval(ticker); ticker = null;
    if (tab === 'run') {
      askEnd = false; var r = run();
      if (r && r.timed) { if (r.end <= Date.now()) { finishExam(true); return; }
        ticker = setInterval(function () { var c = document.getElementById('ex-clock'); if (!c) { clearInterval(ticker); return; } var ms = r.end - Date.now(); if (ms <= 0) { clearInterval(ticker); finishExam(true); return; } c.textContent = clock(ms); c.classList.toggle('is-low', ms < 60000); }, 1000); }
      return;
    }
    if (tab) return;
    var due = run(); if (due && due.timed && due.end <= Date.now()) { finishExam(true); return; }   // time ran out while away: score it
    main.querySelectorAll('input[name="exN"],input[name="exT"],input[name="exM"]').forEach(function (el) { el.addEventListener('change', function () {
      if (el.name === 'exN') examSet.n = +el.value; else if (el.name === 'exT') examSet.timed = el.value === '1'; else if (el.checked) examSet.mods[el.value] = 1; else delete examSet.mods[el.value];
      var nm = el.name, v = el.value; route({ keepScroll: true }); var f = main.querySelector('input[name="' + nm + '"][value="' + v + '"]'); if (f) f.focus({ preventScroll: true });
    }); });
  };
  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-exam-start],[data-exam-drop],[data-xpick],[data-xgo],[data-xflag],[data-xend],[data-xyes],[data-xno]') : null; if (!b) return;
    if (b.hasAttribute('data-exam-start')) { if (run() && !window.confirm('Start a new exam? The one in progress will be deleted without a score.')) return; startExam(); location.hash = '#/exam/run'; return; }
    if (b.hasAttribute('data-exam-drop')) { if (!window.confirm('Delete the exam in progress? It will not be scored.')) return; store.del('examRun'); route({ keepScroll: true }); return; }
    if (b.hasAttribute('data-xyes')) { finishExam(false); return; }
    var r = run(); if (!r) return;
    if (r.timed && r.end <= Date.now()) { finishExam(true); return; }
    var focus = null, top = false;
    if (b.hasAttribute('data-xpick')) { r.p[r.i] = +b.getAttribute('data-xpick'); focus = '[data-xpick="' + r.p[r.i] + '"]'; }
    else if (b.hasAttribute('data-xgo')) { r.i = Math.min(r.k.length - 1, Math.max(0, +b.getAttribute('data-xgo'))); askEnd = false; top = true; focus = '.face__q'; }
    else if (b.hasAttribute('data-xflag')) { r.f[r.i] = r.f[r.i] ? 0 : 1; focus = '[data-xflag]'; }
    else if (b.hasAttribute('data-xend')) { askEnd = true; focus = '[data-xyes]'; }
    else if (b.hasAttribute('data-xno')) { askEnd = false; focus = '[data-xpick]'; }
    var map = document.querySelector('#exam .xmap'); if (map) mapOpen = map.open;
    saveRun(r); paintExam();
    if (top) window.scrollTo(0, 0);
    var f = focus && document.querySelector('#exam ' + focus); if (f) { f.focus({ preventScroll: !askEnd }); if (askEnd) f.scrollIntoView({ block: 'center' }); }
  });
  document.addEventListener('keydown', function (e) {
    var el = document.getElementById('exam'); if (!el || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) return;
    if (/^[a-d]$/i.test(e.key)) { var c = el.querySelectorAll('[data-xpick]')[e.key.toLowerCase().charCodeAt(0) - 97]; if (c) { e.preventDefault(); c.click(); } }
  });
  TITLES.exam = 'Board-style exam';

  /* ---------- mistakes ---------- */
  function missed() {
    var m = h.mistakes(), out = [];
    h.allCards().forEach(function (x) { if (m[x.key]) out.push({ x: x, n: m[x.key].n, d: m[x.key].d }); });
    return out.sort(function (a, b) { return b.d - a.d || b.n - a.n; });
  }
  VIEWS.mistakes = function (tab) {
    var list = missed();
    if (tab === 'practice') return '<div class="wrap page">' + crumb('#/mistakes', 'Mistakes') + '<h1 class="sr-only">Practise mistakes</h1><div id="player" class="player"></div></div>';
    return '<div class="wrap page">' + head('Mistakes', 'Cases answered wrong in a quiz or exam, and cards rated Again. An item leaves the list when you get it right, or rate it Good or Easy.') +
      (list.length ? '<p><a class="btn btn--solid" href="#/mistakes/practice">Practise ' + list.length + ' item' + (list.length === 1 ? '' : 's') + '</a></p>' + h.readyMods().map(function (m) {
        var g = list.filter(function (r) { return r.x.mod.id === m.id; }); if (!g.length) return '';
        return '<h2 class="sub">' + esc(m.title) + ' <span class="muted">' + g.length + '</span></h2><div class="checks">' + g.map(function (r) {
          var c = r.x.c; return '<details class="check"><summary>' + esc(c.q) + '</summary><p><strong>' + esc(c.choices ? c.choices[c.answer] : c.a) + '</strong></p>' + (c.why ? '<p>' + esc(c.why) + '</p>' : '') + '<p class="muted">Missed ' + r.n + ' time' + (r.n === 1 ? '' : 's') + '. <button type="button" class="link-btn" data-unmiss="' + esc(r.x.key) + '">Remove from the list</button></p></details>'; }).join('') + '</div>'; }).join('')
        : '<div class="empty"><h2>Nothing here</h2><p>Wrong answers will be collected for you. <a href="#/exam">Start an exam</a></p></div>') + '</div>';
  };
  AFTER.mistakes = function (tab) {
    if (tab === 'practice') { h.startPlayer(document.getElementById('player'), h.shuffle(missed().map(function (r) { return r.x; })), { back: '#/mistakes', backLabel: 'Back to mistakes' }); return; }
    main.querySelectorAll('[data-unmiss]').forEach(function (b, i) { b.addEventListener('click', function () { h.logAnswer(b.getAttribute('data-unmiss'), true); route({ keepScroll: true }); var d = main.querySelectorAll('.check summary'); (d[Math.min(i, d.length - 1)] || main).focus({ preventScroll: true }); }); });
  };
  TITLES.mistakes = 'Mistakes';

  /* ---------- bookmarks, and one card on its own page ---------- */
  VIEWS.saved = function () {
    var m = h.marks(), keys = Object.keys(m).filter(function (k) { return k.indexOf('#/') === 0 && m[k] && m[k].t; }).sort(function (a, b) { return m[b].d - m[a].d; }), kinds = [];
    keys.forEach(function (k) { if (kinds.indexOf(m[k].k) < 0) kinds.push(m[k].k); });
    return '<div class="wrap page">' + head('Bookmarks', 'Everything you saved with the bookmark button. They are part of your backup.') +
      (keys.length ? kinds.map(function (kd) { return '<h2 class="sub">' + esc(kd) + '</h2><div class="rows">' + keys.filter(function (k) { return m[k].k === kd; }).map(function (k) {
        return '<div class="row saved"><a href="' + esc(k) + '">' + esc(m[k].t) + '</a><button type="button" class="link-btn" data-unmark="' + esc(k) + '" aria-label="Remove bookmark: ' + esc(m[k].t) + '">Remove</button></div>'; }).join('') + '</div>'; }).join('')
        : '<div class="empty"><h2>No bookmarks yet</h2><p>Tap the bookmark sign beside a study guide section, recommendation, flashcard, medicine, emergency card or handout.</p></div>') + '</div>';
  };
  AFTER.saved = function () { main.querySelectorAll('[data-unmark]').forEach(function (b, i) { b.addEventListener('click', function () { h.setMark(b.getAttribute('data-unmark'), null); route({ keepScroll: true }); refocus('[data-unmark]', i); }); }); };
  TITLES.saved = 'Bookmarks';
  VIEWS.card = function (id, deck, cid) {
    var x = byKey([id, deck, cid].join('/'));
    return '<div class="wrap page">' + (x ? crumb('#/m/' + id + '/cards', x.mod.title + ', flashcards') + '<h1 class="sr-only">Flashcard</h1><div id="player" class="player"></div>' : '<div class="empty"><h2>Card not found</h2><p><a href="#/saved">Bookmarks</a></p></div>') + '</div>';
  };
  AFTER.card = function (id, deck, cid) { var x = byKey([id, deck, cid].join('/')); if (x) h.startPlayer(document.getElementById('player'), [x], { back: '#/saved', backLabel: 'Bookmarks' }); };
  TITLES.card = 'Flashcard';

  /* ---------- medicines table: every dose is read from the chapter tables ---------- */
  function low(s) { return plain(s).toLowerCase(); }
  function tables(ref) { var s = sec(ref[0], ref[1]); return s ? s.body.filter(function (b) { return b.table; }).map(function (b) { return b.table; }) : []; }
  function medRows(ref) {   // -> [{ head, row }]
    var out = [], want = ref[2].toLowerCase(), exact = want === 'yes' || want === 'no';
    tables(ref).forEach(function (t) { t.rows.forEach(function (r) { var c = low(r[0]); if (exact ? c === want : c.indexOf(want) !== -1) out.push({ head: t.head, row: r }); }); });
    return out;
  }
  function medCol(ref) {
    var out = null;
    tables(ref).forEach(function (t) { t.head.forEach(function (hd, i) { if (!out && i && low(hd).indexOf(ref[2].toLowerCase()) === 0) out = t.rows.filter(function (r) { return r[i]; }).map(function (r) { return [r[0], r[i]]; }); }); });
    return out;
  }
  function medTip(ref) {
    var s = sec(ref[0], ref[1]); return s && s.body.filter(function (b) { return typeof b === 'string' ? plain(b).indexOf(ref[2]) === 0 : (b.tip || b.note) && ((b.title || '').indexOf(ref[2]) === 0 || plain(b.tip || b.note).indexOf(ref[2]) === 0); })[0];
  }
  function medRecs(m) { var re = new RegExp(m.re || m.n.split(/[ ,(]/)[0], 'i'); return RECS.filter(function (r) { return re.test(r.text); }); }
  // every pointer that finds nothing; used by tools/check_content.js
  window.MG_MEDCHECK = function () {
    var bad = [];
    MEDS.forEach(function (m) {
      (m.rows || []).forEach(function (p) { if (!medRows(p).length) bad.push(m.id + ' rows ' + p.join('/')); });
      (m.cols || []).forEach(function (p) { if (!medCol(p)) bad.push(m.id + ' cols ' + p.join('/')); });
      (m.all || []).forEach(function (p) { if (!tables(p)[p[2]]) bad.push(m.id + ' all ' + p.join('/')); });
      (m.tips || []).forEach(function (p) { if (!medTip(p)) bad.push(m.id + ' tips ' + p.join('/')); });
      (m.like || []).forEach(function (id) { if (!MEDS.some(function (x) { return x.id === id; })) bad.push(m.id + ' like ' + id); });
      if (!m.nd && !(m.rows || m.cols || m.all || m.tips)) bad.push(m.id + ' has no source');
    });
    return bad;
  };
  function dl(rows) { return '<dl class="med__d">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function medBody(m) {
    var groups = [], idx = {};
    function add(ref, html) { var k = ref[0] + '/' + ref[1]; if (!idx[k]) { idx[k] = { ref: ref, h: '' }; groups.push(idx[k]); } idx[k].h += html; }
    (m.cols || []).forEach(function (p) { add(p, dl(medCol(p).map(function (r) { return [rich(r[0]), R(r[1])]; }))); });
    (m.rows || []).forEach(function (p) { medRows(p).forEach(function (x) {
      var name = x.row[0], bare = /^\*\*[^*]+\*\*$/.test(name), rows = [];
      if (!bare || p[2].length < 4 || low(name).indexOf(low(m.n).split(/[ ,(]/)[0]) === -1) rows.push([esc(x.head[0] || 'For'), R(name)]);
      for (var i = 1; i < x.row.length; i++) if (x.row[i]) rows.push([esc(plain(x.head[i])), R(x.row[i])]);
      add(p, dl(rows)); }); });
    (m.all || []).forEach(function (p) { add(p, h.block({ table: tables(p)[p[2]] })); });
    (m.tips || []).forEach(function (p) { add(p, h.block(medTip(p))); });
    var recs = medRecs(m);
    var like = (m.like || []).map(function (id) { return MEDS.filter(function (x) { return x.id === id; })[0]; });
    return (m.nd ? '<p class="med__nd">mhGAP gives <strong>no dose</strong> for this. Use your national formulary.</p>' : '') +
      (m.u ? '<div class="callout callout--upd"><p class="callout__title">Updated 2023</p>' + R(m.u) + '</div>' : '') +
      groups.map(function (g) { return '<section><h3>' + esc(sec(g.ref[0], g.ref[1]).title) + '</h3>' + g.h + '<p class="med__src">' + secLink(g.ref[0], g.ref[1], chapName(g.ref[0])) + '</p></section>'; }).join('') +
      (like.length ? '<p class="med__nd">The table compares it with another entry: ' + like.map(function (x) { return '<a href="#/medicines/' + x.id + '">' + esc(x.n) + '</a>'; }).join(', ') + '.</p>' : '') +
      (recs.length ? '<p class="med__recs"><span class="card__k">2023 recommendations that name it or its class</span> ' + recs.map(function (r) { return recLink(r.id); }).join(' ') + '</p>' : '') +
      '<p>' + markBtn('#/medicines/' + m.id, m.n, 'Medicines', true) + '</p>';
  }
  var medOpen = {}, medState = { q: '', c: '', u: false };
  function medList() {
    var op = medOpen;
    var q = medState.q.trim().toLowerCase();
    var list = MEDS.filter(function (m) { return (!medState.c || m.c === medState.c) && (!medState.u || m.u) && (!q || (m.n + ' ' + m.c + ' ' + m.use.join(' ') + ' ' + (m.u || '')).toLowerCase().indexOf(q) !== -1); });
    return '<p class="muted" role="status">' + list.length + ' of ' + MEDS.length + ' entries</p>' + (list.length ? '<div class="emgroup">' + list.map(function (m) {
      return '<details class="card emcard med" id="med-' + m.id + '" data-med="' + m.id + '" data-open="medicines/' + m.id + '"' + (op[m.id] ? ' open' : '') + '><summary><span class="emcard__t">' + esc(m.n) + '<span class="med__use">' + esc(m.c + '. ' + m.use.join(', ')) + '</span></span>' + (m.u ? '<span class="chip chip--new">2023</span>' : '') + '</summary><div class="emcard__b">' + (op[m.id] ? medBody(m) : '') + '</div></details>'; }).join('') + '</div>'
      : '<div class="empty"><h2>No match</h2><p>Try a class or a condition, such as "mania".</p></div>');
  }
  VIEWS.medicines = function (id) {
    if (!window.MG_BACK && id) medState = { q: '', c: '', u: false };
    medOpen = h.openSet('medicines', id);
    var classes = []; MEDS.forEach(function (m) { if (classes.indexOf(m.c) < 0) classes.push(m.c); });
    return '<div class="wrap page">' + head('Medicines', 'Every medicine in the app, with the doses, side-effects and cautions its chapters give. Tap one to open it.') +
      '<div class="callout callout--caution"><p class="callout__title">For study</p>Confirm every dose against current labelling and your hospital\'s protocol. The same medicine can have different doses in different chapters.</div>' +
      '<div class="filters-grid"><label class="field field--wide"><span class="field__l">Find</span><input type="search" id="med-q" placeholder="For example lithium, mania, epilepsy" value="' + esc(medState.q) + '"></label>' +
      '<label class="field"><span class="field__l">Class</span><select id="med-c"><option value="">All classes</option>' + classes.map(function (c) { return '<option' + (medState.c === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span class="field__l">2023 guideline</span><select id="med-u"><option value="">All</option><option value="1"' + (medState.u ? ' selected' : '') + '>Changed in 2023</option></select></label></div>' +
      '<div id="med-list">' + medList() + '</div><p class="src">Source: ' + SRC16 + '. The chip marks medicines whose place changed in 2023.</p></div>';
  };
  AFTER.medicines = function (id) {
    var box = document.getElementById('med-list');
    function upd() { box.innerHTML = medList(); }
    document.getElementById('med-q').addEventListener('input', function () { medState.q = this.value; upd(); });
    document.getElementById('med-c').addEventListener('change', function () { medState.c = this.value; upd(); });
    document.getElementById('med-u').addEventListener('change', function () { medState.u = !!this.value; upd(); });
    box.addEventListener('toggle', function (e) {   // fill a card when it is first opened
      var d = e.target; if (!d.open || !d.hasAttribute('data-med')) return; var b = d.querySelector('.emcard__b'); if (b.firstChild) return;
      b.innerHTML = medBody(MEDS.filter(function (m) { return m.id === d.getAttribute('data-med'); })[0]);
    }, true);
    openDeep(id && 'med-' + id);
  };
  TITLES.medicines = 'Medicines';

  /* ---------- psychosocial library ---------- */
  function gdef(term) { return (window.MG_GLOSSARY || []).filter(function (g) { return g.term === term; })[0]; }
  function slug(s) { return s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  VIEWS.psychosocial = function (id) {
    var op = h.openSet('psychosocial', id);
    return '<div class="wrap page">' + head('Psychosocial library', 'What each intervention is, who it is for, and where the app explains how to do it.') +
      '<p class="muted"><strong>Offer</strong> is a strong 2023 recommendation and <strong>Consider</strong> a conditional one. Lines without a number come from the 2016 guide.</p>' +
      PSS.map(function (g) { return '<h2 class="sub">' + esc(g.group) + '</h2><div class="emgroup">' + g.items.map(function (x) {
        var d = x.gl && gdef(x.gl), sid = slug(x.n);
        return '<details class="card emcard lib" id="lib-' + sid + '" data-open="psychosocial/' + sid + '"' + (op[sid] ? ' open' : '') + '><summary><span class="emcard__t">' + esc(x.n) + '</span></summary><div class="emcard__b"><p>' + (d ? R(d.def) : R(x.what || '')) + '</p>' + (d ? '<p class="med__src">WHO mhGAP guideline glossary, 2023</p>' : '') +
          '<h3>For whom</h3><ul class="lib__who">' + x.who.map(function (w) { var s = w[3] && w[3].split('/'); return '<li><strong>' + esc(w[1]) + '</strong>: ' + esc(w[0]) + ' ' + (w[2] ? recLink(w[2]) : '<a class="chip chip--link" href="#/m/' + s[0] + '/guide/' + s[1] + '">2016 guide</a>') + '</li>'; }).join('') + '</ul>' +
          '<h3>How to do it</h3><ul>' + x.how.map(function (w) { return '<li>' + secLink(w[0], w[1], w[2]) + ' <span class="muted">' + esc(MG.mod(w[0]).code) + '</span></li>'; }).join('') + '</ul><p>' + markBtn('#/psychosocial/' + sid, x.n, 'Psychosocial library', true) + '</p></div></details>'; }).join('') + '</div>'; }).join('') +
      '<p class="src">Source: ' + SRC16 + '.</p></div>';
  };
  AFTER.psychosocial = function (id) { openDeep(id && 'lib-' + id); };
  TITLES.psychosocial = 'Psychosocial library';

  /* ---------- here or refer ---------- */
  VIEWS.refer = function (id) {
    var op = h.openSet('refer', id);
    function box(cls, t, list, mod) { return list.length ? '<div class="ref ref--' + cls + '"><h3>' + t + '</h3><ul>' + list.map(function (l) { return '<li><a href="#/m/' + mod + '/guide/' + l[1] + '">' + esc(l[0]) + '</a></li>'; }).join('') + '</ul></div>' : ''; }
    return '<div class="wrap page">' + head('Here or refer', 'What a non-specialist does, when to consult or refer, and what cannot wait. Tap a line to read the section it comes from.') +
      '<div class="callout"><p class="callout__title">In every module</p>Think of a specialist or hospital when treatment is not working, side-effects are serious, another physical or mental condition complicates care, or there is a risk of self-harm. ' + secLink('ecp', 'followup', 'Referral and follow-up') + '</div>' +
      '<div class="emgroup">' + REFER.map(function (r) { var m = MG.mod(r.mod); return '<details class="card emcard refc" id="ref-' + r.mod + '" data-open="refer/' + r.mod + '"' + (op[r.mod] ? ' open' : '') + '><summary><span class="emcard__t">' + esc(m.title) + '</span><span class="chip">' + esc(m.code) + '</span></summary><div class="emcard__b">' + box('now', 'Do not wait', r.now, r.mod) + box('ask', 'Consult or refer', r.ask, r.mod) + box('here', 'Do here', r.here, r.mod) + '</div></details>'; }).join('') + '</div>' +
      '<p class="src">Source: ' + SRC16 + '. mhGAP is written for non-specialized settings, so "refer" means to a mental health or other specialist, or a hospital.</p></div>';
  };
  AFTER.refer = function (id) { openDeep(id && 'ref-' + id); };
  TITLES.refer = 'Here or refer';

  /* ---------- first-line helper ---------- */
  VIEWS.first = function (cid, n) {
    var c = FIRST.filter(function (x) { return x.id === cid; })[0], k = c && c.cases[+n], html;
    if (n == null || !k) {
      html = !c ? '<section class="card hnode"><p class="card__k">Step 1 of 2</p><h2>Which condition?</h2><div class="hnode__opts">' + FIRST.map(function (x) { return '<a class="btn" href="#/first/' + x.id + '">' + esc(x.n) + '</a>'; }).join('') + '</div></section>'
        : '<section class="card hnode"><p class="card__k">Step 2 of 2: ' + esc(c.n) + '</p><h2>Which situation?</h2><div class="hnode__opts">' + c.cases.map(function (x, i) { return '<a class="btn" href="#/first/' + c.id + '/' + i + '">' + esc(x.n) + '</a>'; }).join('') + '</div></section><p><a href="#/first">Another condition</a></p>';
    } else {
      var ul = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + R(x) + '</li>'; }).join('') + '</ul>'; };
      html = '<section class="card hnode hnode--go"><p class="card__k">' + esc(c.n) + '</p><h2>' + esc(k.n) + '</h2><h3>First</h3>' + ul(k.first) + (k.next.length ? '<h3>Then</h3>' + ul(k.next) : '') + (k.avoid.length ? '<div class="ref ref--now"><h3>Avoid</h3>' + ul(k.avoid) + '</div>' : '') +
        '<p class="med__recs">' + (k.recs.length ? k.recs.map(function (id) { var r = rec(id); return recLink(id) + ' <span class="muted">' + esc((r.strength || '').toLowerCase()) + '</span>'; }).join(' ') : '<span class="muted">From the 2016 guide. No 2023 recommendation covers this exact situation.</span>') + '</p>' +
        '<p>' + secLink(k.sec[0], k.sec[1], 'Read the section') + '</p><p>' + markBtn('#/first/' + c.id + '/' + n, c.n + ': ' + k.n, 'First-line helper', true) + '</p></section><p><a href="#/first/' + c.id + '">Another situation</a> · <a href="#/first">Another condition</a></p>';
    }
    return '<div class="wrap page">' + head('First-line helper', 'Pick a condition and a situation to see what comes first, what comes next and what to avoid.') + '<div class="helper">' + html + '</div><p class="src">Source: ' + SRC16 + '. Where the two differ, the 2023 recommendation is shown. Doses are in <a href="#/medicines">Medicines</a>.</p></div>';
  };
  TITLES.first = 'First-line helper';

  /* ---------- what changed since 2015: built from the chapters' "What changed" tables and the recommendation list ---------- */
  var chgState = 'all';
  function changed(m) { return h.recsFor(m).filter(function (r) { return r.status === 'new' || r.status === 'update'; }); }
  VIEWS.changes = function (id) {
    var op = h.openSet('changes', id);
    var nNew = RECS.filter(function (r) { return r.status === 'new'; }).length, nUpd = RECS.filter(function (r) { return r.status === 'update'; }).length;
    return '<div class="wrap page">' + head('What changed since 2015', 'The 2023 guideline replaces the 2015 one. ' + nNew + ' entries are new and ' + nUpd + ' are updated. The tables compare them with the 2016 Intervention Guide, which was built on the 2015 guideline.') +
      '<div class="setting"><span class="setting__l">Show</span><div class="seg">' + [['all', 'All'], ['new', 'New'], ['update', 'Updated']].map(function (o) { return '<label><input type="radio" name="chg" value="' + o[0] + '"' + (chgState === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div></div>' +
      '<div class="emgroup">' + MG.mods.map(function (m) {
        var list = changed(m).filter(function (r) { return chgState === 'all' || r.status === chgState; }), s = sec(m.id, 'updates'), t = s && s.body.filter(function (b) { return b.table; })[0];
        if (!list.length) return '';
        return '<details class="card emcard chg" id="chg-' + m.id + '" data-open="changes/' + m.id + '"' + (op[m.id] ? ' open' : '') + '><summary><span class="emcard__t">' + esc(m.title) + '<span class="med__use">' + list.length + ' recommendation' + (list.length === 1 ? '' : 's') + '</span></span><span class="chip">' + esc(m.code) + '</span></summary><div class="emcard__b">' + (t ? '<div class="guide">' + h.block(t) + '</div>' : '') + list.map(function (r) { return h.recCard(r); }).join('') + '<p>' + (s ? secLink(m.id, 'updates', 'What changed, in the chapter') : '<a href="#/m/' + m.id + '">Open the chapter</a>') + '</p></div></details>'; }).join('') + '</div>' +
      '<p class="src">Source: mhGAP guideline. Geneva: World Health Organization; 2023. Licence: CC BY-NC-SA 3.0 IGO. Comparisons are the app\'s own. Entries marked "Retained" are in <a href="#/recs">Recommendations</a>.</p></div>';
  };
  AFTER.changes = function (id) { main.querySelectorAll('input[name="chg"]').forEach(function (r) { r.addEventListener('change', function () { chgState = r.value; route({ keepScroll: true }); var f = main.querySelector('input[name="chg"]:checked'); if (f) f.focus({ preventScroll: true }); }); }); openDeep(id && 'chg-' + id); };
  TITLES.changes = 'What changed since 2015';

  /* ---------- nurse handouts: one printed page each ---------- */
  VIEWS.handouts = function (id) {
    var x = HAND.filter(function (y) { return y.id === id; })[0];
    if (!x) return '<div class="wrap page">' + head('Nurse handouts', 'One page each, to read or print for ward teaching.') + '<div class="rows">' + HAND.map(function (y, i) { return '<a class="row modrow" href="#/handouts/' + y.id + '"><span class="row__num">' + (i + 1) + '</span><span class="modrow__b"><span class="modrow__t">' + esc(y.t) + '</span><span class="modrow__m">' + esc(y.lead) + '</span></span>' + icon('chevron', 'modrow__go') + '</a>'; }).join('') + '</div></div>';
    var dag = JSON.stringify(x.boxes).indexOf('†') !== -1;
    return '<div class="wrap page"><div class="no-print">' + crumb('#/handouts', 'Nurse handouts') + '<p><button type="button" class="btn btn--solid" data-print>Print or save as PDF</button> ' + markBtn('#/handouts/' + x.id, x.t, 'Nurse handouts', true) + '</p></div>' +
      '<article class="handout"><header><p class="handout__k">Teaching handout for nurses</p><h1>' + esc(x.t) + '</h1><p class="handout__l">' + esc(x.lead) + '</p></header><div class="handout__g">' + x.boxes.map(function (b) {
        return '<section class="ref' + (b.tone ? ' ref--' + { 'do': 'here', stop: 'now' }[b.tone] : '') + '"><h2>' + esc(b.t) + '</h2><ul>' + b.items.map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ul></section>'; }).join('') + '</div>' +
      (x.ask ? '<section class="handout__ask"><h2>Words you can use</h2><ul>' + x.ask.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></section>' : '') +
      '<p class="handout__call"><span>Doctor on duty</span><span>Local number</span></p>' +
      '<footer><p>Based on the mhGAP Intervention Guide 2.0 (WHO, 2016) and the 2023 mhGAP guideline, ' + esc(x.src) + ' of MH Gap Study, in the app\'s own words. WHO does not endorse it.' + (dag ? ' † General nursing practice, not WHO text.' : '') + ' For teaching only: not a hospital form or protocol. Give medicines as ordered.</p><p>' + esc((window.APP_META || {}).attribution || '') + '</p></footer></article>' +
      '<p class="no-print">' + secLink(x.sec[0], x.sec[1], 'Read more in the chapter') + '</p></div>';
  };
  AFTER.handouts = function (id) {
    var x = HAND.filter(function (y) { return y.id === id; })[0]; if (x) document.title = x.t + ' — ' + (window.APP_META || {}).name;
    var b = main.querySelector('[data-print]'); if (b) b.addEventListener('click', function () { window.print(); });
  };
  TITLES.handouts = 'Nurse handouts';

  /* ---------- menu and search ---------- */
  var S = api.SEARCH_INDEX;
  MEDS.forEach(function (m) { S.push({ title: 'Medicine: ' + m.n, text: m.c + '. ' + m.use.join(', ') + '. ' + (m.u || ''), href: '#/medicines/' + m.id, kind: 'Medicine' }); });
  PSS.forEach(function (g) { g.items.forEach(function (x) { S.push({ title: x.n, text: (x.what || (gdef(x.gl) || {}).def || '') + ' ' + x.who.map(function (w) { return w[0]; }).join(', '), href: '#/psychosocial/' + slug(x.n), kind: 'Psychosocial' }); }); });
  REFER.forEach(function (r) { S.push({ title: 'Here or refer: ' + MG.mod(r.mod).title, text: r.now.concat(r.ask, r.here).map(function (l) { return l[0]; }).join('. '), href: '#/refer/' + r.mod, kind: 'Here or refer' }); });
  FIRST.forEach(function (c) { c.cases.forEach(function (k, i) { S.push({ title: 'First line: ' + c.n + ', ' + k.n, text: k.first.concat(k.next, k.avoid).map(plain).join('. '), href: '#/first/' + c.id + '/' + i, kind: 'First line' }); }); });
  HAND.forEach(function (x) { S.push({ title: 'Handout: ' + x.t, text: x.lead + ' ' + x.boxes.map(function (b) { return b.t + ' ' + b.items.map(plain).join(' '); }).join(' '), href: '#/handouts/' + x.id, kind: 'Handout' }); });
  var nav = {
    study: [
      { label: 'Board-style exam', href: '#/exam', icon: 'clip', group: 'Study', meta: function () { var r = store.get('examRun', null), e = list('exams')[0]; return r && Array.isArray(r.k) ? 'In progress, ' + (r.i + 1) + ' of ' + r.k.length : e ? 'Last score ' + Math.round(e.r / e.n * 100) + '%' : pool().length + ' cases, mixed'; } },
      { label: 'Mistakes', href: '#/mistakes', icon: 'redo', group: 'Study', meta: function () { var n = missed().length; return n ? n + ' to practise' : 'None collected'; } },
      { label: 'Bookmarks', href: '#/saved', icon: 'mark', group: 'Study', meta: function () { var n = Object.keys(h.marks()).length; return n ? n + ' saved' : 'None yet'; } }
    ],
    reference: [
      { label: 'First-line helper', href: '#/first', icon: 'one', group: 'Reference', meta: 'What comes first, by situation' },
      { label: 'Medicines', href: '#/medicines', icon: 'pill', group: 'Reference', meta: MEDS.length + ' entries, doses and cautions' },
      { label: 'Psychosocial library', href: '#/psychosocial', icon: 'users', group: 'Reference', meta: PSS.reduce(function (n, g) { return n + g.items.length; }, 0) + ' interventions' },
      { label: 'Here or refer', href: '#/refer', icon: 'fork', group: 'Reference', meta: 'Primary care or specialist' },
      { label: 'What changed since 2015', href: '#/changes', icon: 'change', group: 'Reference', meta: '2023 against 2016' },
      { label: 'Nurse handouts', href: '#/handouts', icon: 'news', group: 'Reference', meta: HAND.length + ' pages to print' }
    ]
  };
  var words = { '#/exam': 'board exam test timed mock questions cases', '#/mistakes': 'wrong answers missed review', '#/saved': 'bookmark saved favourites', '#/first': 'first line treatment choice', '#/medicines': 'medicine drug dose table', '#/psychosocial': 'psychosocial library interventions therapy', '#/refer': 'referral primary care specialist hospital', '#/changes': 'updated new 2023 2015', '#/handouts': 'nurse nurses teaching print page' };
  nav.study.concat(nav.reference).slice().reverse().forEach(function (n) { S.unshift({ title: n.label, text: n.label + ' ' + words[n.href], href: n.href, kind: 'Screen' }); });
  return nav;
};
