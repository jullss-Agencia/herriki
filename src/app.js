/* ==========================================================================
   Batería CVE — lógica de la aplicación
   Las preguntas llegan en window.PREGUNTAS (inyectadas por tools/construir.py).
   ========================================================================== */
(function () {
  'use strict';

  var VERSION = '1.0.0';
  var Q = window.PREGUNTAS || [];
  var LETTERS = ['a', 'b', 'c', 'd'];
  var TEMAS = [];
  (function () {
    var seen = {};
    Q.forEach(function (q) { if (!seen[q.tema]) { seen[q.tema] = 1; TEMAS.push(q.tema); } });
    TEMAS.sort();
  })();

  var byId = {};
  Q.forEach(function (q) { byId[q.id] = q; });

  /* ---------------------------------------------------------------- utils */
  var $ = function (id) { return document.getElementById(id); };

  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function fmtTime(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    return m + ':' + String(s % 60).padStart(2, '0');
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }) + ' · ' +
           d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function confirmDlg(title, text, onYes) {
    var dlg = $('confirmDlg');
    $('dlgTitle').textContent = title;
    $('dlgText').textContent = text;
    var yes = $('dlgYes'), no = $('dlgNo');
    function cleanup() { yes.onclick = null; no.onclick = null; }
    yes.onclick = function () { cleanup(); dlg.close(); onYes(); };
    no.onclick = function () { cleanup(); dlg.close(); };
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else if (window.confirm(title + '\n' + text)) { cleanup(); onYes(); }
  }

  /* ------------------------------------------------------------ almacén */
  var KEY = 'bateriaCVE.v1';
  var DEFAULTS = {
    stats: {},          // id -> {ok:n, ko:n, last:'ok'|'ko'}
    marcadas: [],
    run: null,
    history: [],        // [{ts, mode, total, ok, ms}]
    cfg: {
      theme: 'auto', shuffleOpts: false, shuffleQs: false,
      auto: false, vibrate: true, test: 20, examN: 50, examMin: 50, pass: 50
    }
  };

  var S = load();

  function load() {
    var base = JSON.parse(JSON.stringify(DEFAULTS));
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return base;
      var data = JSON.parse(raw);
      if (data && typeof data === 'object') {
        if (data.stats) base.stats = data.stats;
        if (Array.isArray(data.marcadas)) base.marcadas = data.marcadas;
        if (Array.isArray(data.history)) base.history = data.history;
        if (data.run) base.run = data.run;
        if (data.cfg) Object.keys(base.cfg).forEach(function (k) {
          if (data.cfg[k] !== undefined) base.cfg[k] = data.cfg[k];
        });
      }
    } catch (e) { /* almacenamiento no disponible o corrupto: valores por defecto */ }
    return base;
  }

  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(S)); }
      catch (e) { /* modo privado o cuota llena: seguimos en memoria */ }
    }, 120);
  }

  function stat(id) {
    if (!S.stats[id]) S.stats[id] = { ok: 0, ko: 0, last: null };
    return S.stats[id];
  }

  /* ------------------------------------------------------- selecciones */
  function idsFalladas() {
    return Q.filter(function (q) { var s = S.stats[q.id]; return s && s.last === 'ko'; })
            .map(function (q) { return q.id; });
  }
  function idsNuevas() {
    return Q.filter(function (q) { return !S.stats[q.id]; }).map(function (q) { return q.id; });
  }
  function idsDominadas() {
    return Q.filter(function (q) { var s = S.stats[q.id]; return s && s.last === 'ok'; })
            .map(function (q) { return q.id; });
  }

  /* ------------------------------------------------------------- vistas */
  var VIEWS = ['home', 'quiz', 'result', 'list', 'stats', 'settings'];
  var view = 'home';

  function show(name, opts) {
    opts = opts || {};
    view = name;
    VIEWS.forEach(function (v) { $('v-' + v).classList.toggle('hidden', v !== name); });

    var inQuiz = name === 'quiz';
    $('quizbar').classList.toggle('hidden', !inQuiz);
    $('tabbar').classList.toggle('hidden', inQuiz);
    $('btnMark').classList.toggle('hidden', !inQuiz);
    $('timer').classList.toggle('hidden', !(inQuiz && run && run.mode === 'examen'));
    $('btnBack').classList.toggle('hidden', name === 'home');

    var titles = {
      home: 'Batería CVE', quiz: (run && run.title) || 'Test',
      result: 'Resultado', list: 'Preguntas', stats: 'Progreso', settings: 'Ajustes'
    };
    $('title').textContent = titles[name];
    if (inQuiz && run) {
      $('title').textContent = run.title + ' · ' + (run.i + 1) + '/' + run.ids.length;
    }

    document.querySelectorAll('.tab').forEach(function (t) {
      if (t.dataset.view === name) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });

    if (name === 'home') renderHome();
    if (name === 'stats') renderStats();
    if (name === 'list') renderList();
    if (name === 'settings') renderSettings();
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }

  /* --------------------------------------------------------------- inicio */
  function setRing(barId, pctId, pct) {
    var C = 2 * Math.PI * 42;
    var bar = $(barId);
    bar.setAttribute('stroke-dasharray', (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1));
    // con linecap redondo, un 0% dibujaría un punto suelto
    bar.style.strokeLinecap = pct > 0.5 ? 'round' : 'butt';
    $(pctId).textContent = Math.round(pct) + '%';
  }

  function renderHome() {
    var dom = idsDominadas().length;
    setRing('ringBar', 'ringPct', dom / Q.length * 100);

    var ok = 0, ko = 0;
    Object.keys(S.stats).forEach(function (k) { ok += S.stats[k].ok; ko += S.stats[k].ko; });
    $('kOk').textContent = ok;
    $('kKo').textContent = ko;
    $('kPct').textContent = (ok + ko) ? Math.round(ok / (ok + ko) * 100) + '%' : '—';
    $('heroSub').textContent = Q.length + ' preguntas · ' + dom + ' dominadas';

    var nf = idsFalladas().length, nm = S.marcadas.length, nn = idsNuevas().length;
    $('nFail').textContent = nf;
    $('nMark').textContent = nm;
    $('nNew').textContent = nn;
    $('mFail').disabled = nf === 0;
    $('mMark').disabled = nm === 0;
    $('mNew').disabled = nn === 0;

    $('testSub').textContent = S.cfg.test + ' preguntas al azar, con corrección';
    $('examSub').textContent = S.cfg.examN + ' preguntas · ' + S.cfg.examMin + ' min · sin ayudas';

    var r = S.run;
    var canResume = r && r.ids && r.i < r.ids.length;
    $('mResume').classList.toggle('hidden', !canResume);
    if (canResume) {
      $('resumeSub').textContent = r.title + ' · pregunta ' + (r.i + 1) + ' de ' + r.ids.length;
    }

    var list = $('temaList');
    list.innerHTML = '';
    TEMAS.forEach(function (t) {
      var ids = Q.filter(function (q) { return q.tema === t; });
      var okN = ids.filter(function (q) { var s = S.stats[q.id]; return s && s.last === 'ok'; }).length;
      var pct = Math.round(okN / ids.length * 100);
      var b = document.createElement('button');
      b.className = 'tema-row';
      b.innerHTML =
        '<span class="tema-main"><b></b><span class="tema-meter"><i style="width:' + pct + '%"></i></span></span>' +
        '<span class="tema-pct">' + okN + '/' + ids.length + '</span>' +
        '<span class="chev" aria-hidden="true">›</span>';
      b.querySelector('b').textContent = t;
      b.onclick = function () { startRun('tema', t); };
      list.appendChild(b);
    });
  }

  /* --------------------------------------------------------------- runner */
  var run = null;
  var timerInt = null;

  function startRun(mode, arg) {
    var ids, title, limitMs = 0, feedback = true;

    if (mode === 'estudio') {
      ids = Q.map(function (q) { return q.id; });
      if (S.cfg.shuffleQs) ids = shuffle(ids);
      title = 'Estudio · 200';
    } else if (mode === 'test') {
      ids = shuffle(Q.map(function (q) { return q.id; })).slice(0, S.cfg.test);
      title = 'Test rápido';
    } else if (mode === 'examen') {
      ids = shuffle(Q.map(function (q) { return q.id; })).slice(0, S.cfg.examN);
      title = 'Simulacro';
      limitMs = S.cfg.examMin * 60000;
      feedback = false;
    } else if (mode === 'falladas') {
      ids = shuffle(idsFalladas());
      title = 'Falladas';
    } else if (mode === 'marcadas') {
      ids = S.marcadas.slice().filter(function (id) { return byId[id]; });
      title = 'Marcadas';
    } else if (mode === 'nuevas') {
      ids = idsNuevas();
      title = 'Sin responder';
    } else if (mode === 'tema') {
      ids = Q.filter(function (q) { return q.tema === arg; }).map(function (q) { return q.id; });
      if (S.cfg.shuffleQs) ids = shuffle(ids);
      title = arg;
    } else if (mode === 'una') {
      ids = [arg];
      title = 'Pregunta ' + arg;
    }

    if (!ids || !ids.length) { toast('No hay preguntas para este modo'); return; }

    run = {
      mode: mode, title: title, ids: ids, i: 0, answers: {}, orders: {},
      feedback: feedback, limitMs: limitMs, startedAt: Date.now(), elapsed: 0
    };
    S.run = run; save();
    startTimer();
    renderQuestion();
    show('quiz');
  }

  function resumeRun() {
    if (!S.run || !S.run.ids) return;
    run = S.run;
    run.startedAt = Date.now();
    startTimer();
    renderQuestion();
    show('quiz');
  }

  function startTimer() {
    clearInterval(timerInt);
    if (!run || run.mode !== 'examen') return;
    timerInt = setInterval(function () {
      var left = run.limitMs - (run.elapsed + (Date.now() - run.startedAt));
      var el = $('timer');
      el.textContent = fmtTime(left);
      el.classList.toggle('low', left < 60000);
      if (left <= 0) { clearInterval(timerInt); toast('Se acabó el tiempo'); finish(); }
    }, 250);
  }

  function currentQ() { return byId[run.ids[run.i]]; }

  function orderFor(q) {
    if (!S.cfg.shuffleOpts) return [0, 1, 2, 3];
    if (!run.orders[q.id]) run.orders[q.id] = shuffle([0, 1, 2, 3]);
    return run.orders[q.id];
  }

  function renderQuestion() {
    var q = currentQ();
    var answered = run.answers[q.id];
    var order = orderFor(q);

    $('qProgress').style.width = ((run.i) / run.ids.length * 100) + '%';
    $('qNum').textContent = 'Nº ' + q.id;
    $('qTema').textContent = q.tema;
    $('qText').textContent = q.pregunta;
    $('title').textContent = run.title + ' · ' + (run.i + 1) + '/' + run.ids.length;

    $('btnMark').setAttribute('aria-pressed', S.marcadas.indexOf(q.id) >= 0 ? 'true' : 'false');
    $('btnMark').textContent = S.marcadas.indexOf(q.id) >= 0 ? '★' : '☆';

    var box = $('qOptions');
    box.innerHTML = '';
    order.forEach(function (origIdx, pos) {
      var b = document.createElement('button');
      b.className = 'option';
      b.type = 'button';
      b.innerHTML = '<span class="letter">' + LETTERS[pos] + '</span><span class="txt"></span>' +
                    '<span class="mark"></span>';
      b.querySelector('.txt').textContent = q.opciones[origIdx];
      b.dataset.orig = origIdx;

      if (answered !== undefined) {
        if (run.feedback) {
          b.disabled = true;
          if (origIdx === q.correcta) {
            b.classList.add('correct');
            b.querySelector('.mark').textContent = '✓';
          } else if (origIdx === answered) {
            b.classList.add('wrong');
            b.querySelector('.mark').textContent = '✗';
          } else {
            b.classList.add('dim');
          }
        } else if (origIdx === answered) {
          b.classList.add('picked');
        }
      }
      b.onclick = function () { answer(origIdx); };
      box.appendChild(b);
    });

    var fb = $('qFeedback');
    if (answered !== undefined && run.feedback) {
      var right = answered === q.correcta;
      fb.className = 'feedback ' + (right ? 'ok' : 'ko');
      fb.textContent = right
        ? '✓ Correcto'
        : '✗ Incorrecto · la respuesta es ' + LETTERS[order.indexOf(q.correcta)] + ') ' + q.opciones[q.correcta];
    } else {
      fb.className = 'feedback hidden';
      fb.textContent = '';
    }

    var last = run.i === run.ids.length - 1;
    $('btnNext').textContent = last ? 'Finalizar' : 'Siguiente';
    $('btnPrev').disabled = run.i === 0;
    $('btnNext').disabled = run.feedback && answered === undefined && !last;
  }

  function answer(origIdx) {
    var q = currentQ();
    if (run.answers[q.id] !== undefined && run.feedback) return; // ya corregida
    var first = run.answers[q.id] === undefined;
    run.answers[q.id] = origIdx;

    if (run.feedback && first) {
      var s = stat(q.id);
      if (origIdx === q.correcta) { s.ok++; s.last = 'ok'; }
      else {
        s.ko++; s.last = 'ko';
        if (S.cfg.vibrate && navigator.vibrate) navigator.vibrate(120);
      }
    }
    save();
    renderQuestion();

    if (run.feedback && origIdx === q.correcta && S.cfg.auto) {
      setTimeout(function () { if (run && run.answers[q.id] !== undefined) next(); }, 700);
    }
  }

  function next() {
    if (run.i >= run.ids.length - 1) { finish(); return; }
    run.i++; save(); renderQuestion(); window.scrollTo(0, 0);
  }
  function prev() {
    if (run.i === 0) return;
    run.i--; save(); renderQuestion(); window.scrollTo(0, 0);
  }

  function finish() {
    clearInterval(timerInt);
    var elapsed = run.elapsed + (Date.now() - run.startedAt);

    // En modo examen la corrección se aplica al terminar.
    if (!run.feedback) {
      run.ids.forEach(function (id) {
        var a = run.answers[id];
        if (a === undefined) return;
        var s = stat(id);
        if (a === byId[id].correcta) { s.ok++; s.last = 'ok'; } else { s.ko++; s.last = 'ko'; }
      });
    }

    var ok = 0, ko = 0, blank = 0;
    run.ids.forEach(function (id) {
      var a = run.answers[id];
      if (a === undefined) blank++;
      else if (a === byId[id].correcta) ok++;
      else ko++;
    });

    S.history.unshift({ ts: Date.now(), mode: run.title, total: run.ids.length, ok: ok, ms: elapsed });
    S.history = S.history.slice(0, 25);

    var finished = run;
    S.run = null; save();
    renderResult(finished, ok, ko, blank, elapsed);
    run = null;
    show('result');
  }

  /* ----------------------------------------------------------- resultado */
  function renderResult(r, ok, ko, blank, ms) {
    var pct = Math.round(ok / r.ids.length * 100);
    var big = $('rBig');
    big.textContent = pct + '%';
    big.className = 'big ' + (pct >= S.cfg.pass ? 'pass' : 'fail');

    $('rVerdict').textContent = pct >= S.cfg.pass
      ? (pct === 100 ? '¡Pleno! Todas correctas' : 'Superado')
      : 'No superado';
    $('rDetail').textContent = ok + ' aciertos · ' + ko + ' fallos' +
      (blank ? ' · ' + blank + ' en blanco' : '') + ' · ' + fmtTime(ms);

    var fails = r.ids.filter(function (id) { return r.answers[id] !== byId[id].correcta; });
    $('rRetryFail').classList.toggle('hidden', fails.length === 0);
    $('rRetrySub').textContent = fails.length + ' pregunta' + (fails.length === 1 ? '' : 's') + ' por repasar';
    $('rRetryFail').onclick = function () {
      run = {
        mode: 'repaso', title: 'Repaso de fallos', ids: fails, i: 0, answers: {}, orders: {},
        feedback: true, limitMs: 0, startedAt: Date.now(), elapsed: 0
      };
      S.run = run; save(); renderQuestion(); show('quiz');
    };
    $('rRepeat').onclick = function () { startRun(r.mode === 'repaso' ? 'test' : r.mode, r.title); };

    $('rReviewTitle').textContent = fails.length ? 'Revisión de los fallos' : 'Revisión';
    var box = $('rReview');
    box.innerHTML = '';
    var toShow = fails.length ? fails : r.ids;
    toShow.forEach(function (id) {
      var q = byId[id];
      var a = r.answers[id];
      var right = a === q.correcta;
      var d = document.createElement('details');
      d.className = 'review-item' + (right ? ' ok-item' : '');
      var sum = document.createElement('summary');
      sum.innerHTML = '<span class="n">' + q.id + '</span><span class="s"></span>';
      sum.querySelector('.s').textContent = q.pregunta;
      var body = document.createElement('div');
      body.className = 'review-body';
      var html = '<p class="lbl">Respuesta correcta</p><p class="ans-ok"></p>';
      if (a === undefined) html += '<p class="lbl">Tu respuesta</p><p>Sin responder</p>';
      else if (!right) html += '<p class="lbl">Tu respuesta</p><p class="ans-ko"></p>';
      body.innerHTML = html;
      body.querySelector('.ans-ok').textContent = LETTERS[q.correcta] + ') ' + q.opciones[q.correcta];
      if (!right && a !== undefined) body.querySelector('.ans-ko').textContent = LETTERS[a] + ') ' + q.opciones[a];
      d.appendChild(sum); d.appendChild(body);
      box.appendChild(d);
    });
  }

  /* ------------------------------------------------------------- listado */
  var listFilter = 'todas';
  var listQuery = '';

  function renderListFilters() {
    var box = $('listFilters');
    if (box.childElementCount) return;
    var opts = [
      ['todas', 'Todas'], ['falladas', 'Falladas'], ['marcadas', 'Marcadas'],
      ['nuevas', 'Sin responder'], ['dominadas', 'Dominadas']
    ].concat(TEMAS.map(function (t) { return ['tema:' + t, t]; }));
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'filter';
      b.textContent = o[1];
      b.dataset.f = o[0];
      b.setAttribute('aria-pressed', o[0] === listFilter ? 'true' : 'false');
      b.onclick = function () {
        listFilter = o[0];
        box.querySelectorAll('.filter').forEach(function (x) {
          x.setAttribute('aria-pressed', x.dataset.f === listFilter ? 'true' : 'false');
        });
        renderList();
      };
      box.appendChild(b);
    });
  }

  function renderList() {
    renderListFilters();
    var qn = norm(listQuery.trim());
    var items = Q.filter(function (q) {
      var s = S.stats[q.id];
      if (listFilter === 'falladas' && !(s && s.last === 'ko')) return false;
      if (listFilter === 'dominadas' && !(s && s.last === 'ok')) return false;
      if (listFilter === 'nuevas' && s) return false;
      if (listFilter === 'marcadas' && S.marcadas.indexOf(q.id) < 0) return false;
      if (listFilter.indexOf('tema:') === 0 && q.tema !== listFilter.slice(5)) return false;
      if (qn) {
        var hay = norm(q.pregunta + ' ' + q.opciones.join(' ') + ' ' + q.id);
        if (hay.indexOf(qn) < 0) return false;
      }
      return true;
    });

    $('listCount').textContent = items.length + ' de ' + Q.length;

    var box = $('qList');
    box.innerHTML = '';
    if (!items.length) {
      box.innerHTML = '<div class="empty"><span class="emo">🔍</span>Sin resultados</div>';
      return;
    }
    items.slice(0, 300).forEach(function (q) {
      var s = S.stats[q.id];
      var b = document.createElement('button');
      b.className = 'qlist-item';
      var cls = s ? (s.last === 'ok' ? 'ok' : 'ko') : '';
      b.innerHTML = '<span class="dot ' + cls + '"></span><span class="n">' + q.id + '</span><span class="t"></span>';
      b.querySelector('.t').textContent = q.pregunta;
      b.onclick = function () { startRun('una', q.id); };
      box.appendChild(b);
    });
  }

  /* ------------------------------------------------------------ progreso */
  function renderStats() {
    var dom = idsDominadas().length;
    setRing('ringBar2', 'ringPct2', dom / Q.length * 100);

    var seen = Object.keys(S.stats).length;
    var ok = 0, ko = 0;
    Object.keys(S.stats).forEach(function (k) { ok += S.stats[k].ok; ko += S.stats[k].ko; });

    $('sSeen').textContent = seen;
    $('sOk').textContent = dom;
    $('sKo').textContent = idsFalladas().length;
    $('statHead').textContent = seen ? dom + ' de ' + Q.length + ' dominadas' : 'Aún sin datos';
    $('statSub').textContent = (ok + ko)
      ? 'Has respondido ' + (ok + ko) + ' veces, con un ' + Math.round(ok / (ok + ko) * 100) + '% de acierto'
      : 'Empieza un test para ver tu progreso';

    var box = $('statTemas');
    box.innerHTML = '';
    TEMAS.map(function (t) {
      var ids = Q.filter(function (q) { return q.tema === t; });
      var okN = ids.filter(function (q) { var s = S.stats[q.id]; return s && s.last === 'ok'; }).length;
      return { t: t, n: ids.length, ok: okN, pct: okN / ids.length };
    }).sort(function (a, b) { return a.pct - b.pct; }).forEach(function (r) {
      var el = document.createElement('div');
      el.className = 'tema-row';
      el.innerHTML =
        '<span class="tema-main"><b></b><span class="tema-meter"><i style="width:' +
        Math.round(r.pct * 100) + '%"></i></span></span>' +
        '<span class="tema-pct">' + r.ok + '/' + r.n + '</span>';
      el.querySelector('b').textContent = r.t;
      box.appendChild(el);
    });

    var h = $('history');
    h.innerHTML = '';
    if (!S.history.length) {
      h.innerHTML = '<div class="empty"><span class="emo">📭</span>Todavía no has terminado ningún test</div>';
      return;
    }
    S.history.forEach(function (e) {
      var pct = Math.round(e.ok / e.total * 100);
      var d = document.createElement('div');
      d.className = 'review-item' + (pct >= S.cfg.pass ? ' ok-item' : '');
      d.innerHTML = '<div style="padding:12px 14px;display:flex;gap:10px;align-items:center">' +
        '<b style="font-size:15px;min-width:46px;font-variant-numeric:tabular-nums">' + pct + '%</b>' +
        '<span style="flex:1;min-width:0"><b style="font-size:14px;display:block"></b>' +
        '<span style="font-size:12.5px;color:var(--text-muted)">' + fmtDate(e.ts) + ' · ' +
        e.ok + '/' + e.total + ' · ' + fmtTime(e.ms) + '</span></span></div>';
      d.querySelector('span b').textContent = e.mode;
      h.appendChild(d);
    });
  }

  /* ------------------------------------------------------------- ajustes */
  function applyTheme() {
    var t = S.cfg.theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
  }

  function renderSettings() {
    $('segTheme').querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.theme === S.cfg.theme ? 'true' : 'false');
    });
    [['swShuffleOpts', 'shuffleOpts'], ['swShuffleQs', 'shuffleQs'],
     ['swAuto', 'auto'], ['swVibrate', 'vibrate']].forEach(function (p) {
      $(p[0]).setAttribute('aria-checked', S.cfg[p[1]] ? 'true' : 'false');
    });
    $('numTest').textContent = S.cfg.test;
    $('numExamN').textContent = S.cfg.examN;
    $('numExamMin').textContent = S.cfg.examMin;
    $('numPass').textContent = S.cfg.pass;
    $('verLine').textContent = 'Versión ' + VERSION + ' · ' + Q.length + ' preguntas';
  }

  var LIMITS = { test: [5, 100], examN: [10, 200], examMin: [5, 180], pass: [30, 100] };

  /* -------------------------------------------------------------- eventos */
  function bind() {
    document.querySelectorAll('.tab').forEach(function (t) {
      t.onclick = function () { show(t.dataset.view); };
    });

    document.querySelectorAll('.mode[data-mode]').forEach(function (m) {
      m.onclick = function () { startRun(m.dataset.mode); };
    });
    $('mResume').onclick = resumeRun;

    $('btnNext').onclick = next;
    $('btnPrev').onclick = prev;

    $('btnBack').onclick = function () {
      if (view === 'quiz') {
        if (run && run.mode === 'examen') {
          confirmDlg('¿Salir del simulacro?', 'Se guardará para poder continuar más tarde.', leaveQuiz);
        } else leaveQuiz();
      } else show('home');
    };

    function leaveQuiz() {
      clearInterval(timerInt);
      if (run) { run.elapsed += Date.now() - run.startedAt; S.run = run; save(); }
      run = null;
      show('home');
    }

    $('btnMark').onclick = function () {
      if (!run) return;
      var id = currentQ().id;
      var i = S.marcadas.indexOf(id);
      if (i < 0) { S.marcadas.push(id); toast('Pregunta marcada'); }
      else { S.marcadas.splice(i, 1); toast('Marca quitada'); }
      save(); renderQuestion();
    };

    $('btnTheme').onclick = function () {
      var order = ['auto', 'light', 'dark'];
      S.cfg.theme = order[(order.indexOf(S.cfg.theme) + 1) % 3];
      applyTheme(); save();
      toast({ auto: 'Tema del sistema', light: 'Tema claro', dark: 'Tema oscuro' }[S.cfg.theme]);
      if (view === 'settings') renderSettings();
    };

    $('qSearch').oninput = function (e) { listQuery = e.target.value; renderList(); };

    $('segTheme').querySelectorAll('button').forEach(function (b) {
      b.onclick = function () { S.cfg.theme = b.dataset.theme; applyTheme(); save(); renderSettings(); };
    });

    [['swShuffleOpts', 'shuffleOpts'], ['swShuffleQs', 'shuffleQs'],
     ['swAuto', 'auto'], ['swVibrate', 'vibrate']].forEach(function (p) {
      $(p[0]).onclick = function () { S.cfg[p[1]] = !S.cfg[p[1]]; save(); renderSettings(); };
    });

    document.querySelectorAll('[data-num]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.num, lim = LIMITS[k];
        var v = S.cfg[k] + Number(b.dataset.delta);
        S.cfg[k] = Math.min(lim[1], Math.max(lim[0], v));
        save(); renderSettings();
      };
    });

    $('btnExport').onclick = function () {
      var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'bateria-cve-progreso.json';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      toast('Progreso exportado');
    };

    $('btnImport').onclick = function () { $('fileImport').click(); };
    $('fileImport').onchange = function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var d = JSON.parse(fr.result);
          if (!d || typeof d !== 'object' || !d.stats) throw new Error('formato');
          S.stats = d.stats || {};
          S.marcadas = Array.isArray(d.marcadas) ? d.marcadas : [];
          S.history = Array.isArray(d.history) ? d.history : [];
          if (d.cfg) Object.keys(S.cfg).forEach(function (k) {
            if (d.cfg[k] !== undefined) S.cfg[k] = d.cfg[k];
          });
          S.run = d.run || null;
          save(); applyTheme(); renderSettings();
          toast('Progreso restaurado');
        } catch (err) { toast('Archivo no válido'); }
      };
      fr.readAsText(f);
      e.target.value = '';
    };

    $('btnReset').onclick = function () {
      confirmDlg('¿Borrar todo el progreso?', 'Se perderán aciertos, fallos, marcadas e historial. No se puede deshacer.',
        function () {
          S.stats = {}; S.marcadas = []; S.history = []; S.run = null;
          save(); renderSettings(); toast('Progreso borrado');
        });
    };

    // Teclado (cómodo en portátil)
    document.addEventListener('keydown', function (e) {
      if (view !== 'quiz' || !run) return;
      if (e.target.tagName === 'INPUT') return;
      var k = e.key.toLowerCase();
      var idx = LETTERS.indexOf(k);
      if (idx < 0 && k >= '1' && k <= '4') idx = Number(k) - 1;
      if (idx >= 0) {
        var btn = $('qOptions').children[idx];
        if (btn && !btn.disabled) btn.click();
        e.preventDefault();
      } else if (k === 'enter' || k === 'arrowright') {
        if (!$('btnNext').disabled) next();
      } else if (k === 'arrowleft') prev();
    });

    // Deslizar entre preguntas
    var tx = 0, ty = 0;
    var quiz = $('v-quiz');
    quiz.addEventListener('touchstart', function (e) {
      tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY;
    }, { passive: true });
    quiz.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) < 70 || Math.abs(dy) > 60) return;
      if (dx < 0 && !$('btnNext').disabled) next();
      if (dx > 0) prev();
    }, { passive: true });

    // Sombra de la cabecera al bajar
    window.addEventListener('scroll', function () {
      $('topbar').classList.toggle('is-stuck', window.scrollY > 4);
    }, { passive: true });

    // Guardar el tiempo del simulacro si se cierra la pestaña
    window.addEventListener('pagehide', function () {
      if (run) { run.elapsed += Date.now() - run.startedAt; run.startedAt = Date.now(); S.run = run; }
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignorado */ }
    });

    document.addEventListener('visibilitychange', function () {
      if (!run || run.mode !== 'examen') return;
      if (document.hidden) {
        run.elapsed += Date.now() - run.startedAt;
        clearInterval(timerInt);
      } else {
        run.startedAt = Date.now();
        startTimer();
      }
    });
  }

  /* ----------------------------------------------------------------- init */
  applyTheme();
  bind();
  show('home');

  // Solo la build autónoma (index.html) trae manifest y service worker al lado.
  if ('serviceWorker' in navigator &&
      location.protocol.indexOf('http') === 0 &&
      document.querySelector('link[rel="manifest"]')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sin modo offline */ });
    });
  }
})();
