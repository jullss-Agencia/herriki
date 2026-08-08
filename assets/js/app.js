/* =========================================================
   PER · App de estudio
   Motor de la aplicación: rutas, tests, examen y progreso.
   ========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     1. Definición de las unidades teóricas (RD 875/2014)
     examQ = preguntas de esa materia en el examen oficial
     maxErr = errores máximos permitidos en esa materia
     ------------------------------------------------------- */
  var UNITS = [
    { id: 'ut01', num: 1,  name: 'Nomenclatura náutica',        examQ: 4,  maxErr: null },
    { id: 'ut02', num: 2,  name: 'Elementos de amarre y fondeo', examQ: 2,  maxErr: null },
    { id: 'ut03', num: 3,  name: 'Seguridad en la mar',          examQ: 4,  maxErr: null },
    { id: 'ut04', num: 4,  name: 'Legislación',                  examQ: 2,  maxErr: null },
    { id: 'ut05', num: 5,  name: 'Balizamiento',                 examQ: 5,  maxErr: 2 },
    { id: 'ut06', num: 6,  name: 'Reglamento (RIPA)',            examQ: 10, maxErr: 5 },
    { id: 'ut07', num: 7,  name: 'Maniobra y navegación',        examQ: 2,  maxErr: null },
    { id: 'ut08', num: 8,  name: 'Emergencias en la mar',        examQ: 3,  maxErr: null },
    { id: 'ut09', num: 9,  name: 'Meteorología',                 examQ: 4,  maxErr: null },
    { id: 'ut10', num: 10, name: 'Teoría de navegación',         examQ: 3,  maxErr: null },
    { id: 'ut11', num: 11, name: 'Carta de navegación',          examQ: 6,  maxErr: 2 }
  ];

  var EXAM = {
    total: 45,
    minCorrect: 32,      // mínimo de aciertos para superar el examen
    minutes: 90
  };

  /* -------------------------------------------------------
     2. Carga del banco de preguntas
     ------------------------------------------------------- */
  var BANK = window.PER_BANK || {};
  var THEORY = window.PER_THEORY || {};

  UNITS.forEach(function (u) {
    var list = BANK[u.id] || [];
    list.forEach(function (q, i) {
      q.id = u.id + '-' + (i + 1);
      q.unit = u.id;
    });
    u.questions = list;
    u.count = list.length;
  });

  var ALL = UNITS.reduce(function (acc, u) { return acc.concat(u.questions); }, []);
  var BY_ID = {};
  ALL.forEach(function (q) { BY_ID[q.id] = q; });

  function unitById(id) {
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i];
    return null;
  }

  /* -------------------------------------------------------
     3. Persistencia
     ------------------------------------------------------- */
  var KEY = 'per-study-v1';
  var store = load();

  function load() {
    var base = { stats: {}, exams: [], theme: null, lastRoute: null };
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      return {
        stats: parsed.stats || {},
        exams: parsed.exams || [],
        theme: parsed.theme || null,
        lastRoute: parsed.lastRoute || null
      };
    } catch (e) { return base; }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* modo privado */ }
  }

  function record(qid, ok) {
    var s = store.stats[qid] || { ok: 0, ko: 0, last: null };
    if (ok) s.ok++; else s.ko++;
    s.last = ok ? 'ok' : 'ko';
    s.t = Date.now();
    store.stats[qid] = s;
    save();
  }

  function statOf(qid) { return store.stats[qid] || { ok: 0, ko: 0, last: null }; }

  function unitProgress(u) {
    var seen = 0, mastered = 0, failing = 0;
    u.questions.forEach(function (q) {
      var s = store.stats[q.id];
      if (!s) return;
      seen++;
      if (s.last === 'ok') mastered++; else failing++;
    });
    return {
      seen: seen, mastered: mastered, failing: failing,
      total: u.count,
      pct: u.count ? Math.round(mastered / u.count * 100) : 0
    };
  }

  function globalProgress() {
    var seen = 0, mastered = 0, failing = 0, ok = 0, ko = 0;
    ALL.forEach(function (q) {
      var s = store.stats[q.id];
      if (!s) return;
      seen++; ok += s.ok; ko += s.ko;
      if (s.last === 'ok') mastered++; else failing++;
    });
    return {
      seen: seen, mastered: mastered, failing: failing, total: ALL.length,
      answers: ok + ko, ok: ok, ko: ko,
      accuracy: (ok + ko) ? Math.round(ok / (ok + ko) * 100) : 0,
      pct: ALL.length ? Math.round(mastered / ALL.length * 100) : 0
    };
  }

  function failedQuestions() {
    return ALL.filter(function (q) {
      var s = store.stats[q.id];
      return s && s.last === 'ko';
    });
  }

  /* -------------------------------------------------------
     4. Utilidades
     ------------------------------------------------------- */
  var LETTERS = ['A', 'B', 'C', 'D'];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Prepara una pregunta para jugarla: baraja las opciones salvo que
     lleve la marca `ns` (no shuffle), y recalcula el índice correcto. */
  function prepare(q) {
    var idx = [0, 1, 2, 3];
    if (!q.ns) idx = shuffle(idx);
    return {
      ref: q,
      id: q.id,
      unit: q.unit,
      text: q.q,
      options: idx.map(function (i) { return q.a[i]; }),
      correct: idx.indexOf(q.c),
      explain: q.e || '',
      answer: null
    };
  }

  /* Selección ponderada: primero las nunca vistas, luego las falladas,
     y por último las ya acertadas. */
  function pick(pool, n) {
    var unseen = [], failed = [], known = [];
    pool.forEach(function (q) {
      var s = store.stats[q.id];
      if (!s) unseen.push(q);
      else if (s.last === 'ko') failed.push(q);
      else known.push(q);
    });
    var ordered = shuffle(unseen).concat(shuffle(failed), shuffle(known));
    return ordered.slice(0, n);
  }

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }) +
           ' · ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  /* -------------------------------------------------------
     5. Tema claro / oscuro
     ------------------------------------------------------- */
  function applyTheme() {
    if (store.theme) document.documentElement.setAttribute('data-theme', store.theme);
    else document.documentElement.removeAttribute('data-theme');
  }

  document.getElementById('themeToggle').addEventListener('click', function () {
    var order = [null, 'light', 'dark'];
    var i = order.indexOf(store.theme);
    store.theme = order[(i + 1) % order.length];
    save(); applyTheme();
  });
  applyTheme();

  /* -------------------------------------------------------
     6. Router
     ------------------------------------------------------- */
  var view = document.getElementById('view');
  var session = null;   // sesión de test/examen en curso

  var ROUTES = {
    home: renderHome,
    temario: renderTemario,
    tema: renderTema,
    tests: renderTests,
    examen: renderExamen,
    quiz: renderQuiz,
    resultado: renderResultado,
    progreso: renderProgreso
  };

  function go(route, arg) {
    location.hash = '#/' + route + (arg ? '/' + arg : '');
  }

  function route() {
    var parts = (location.hash || '#/home').replace(/^#\/?/, '').split('/');
    var name = parts[0] || 'home';
    var arg = parts[1] || null;
    var fn = ROUTES[name] || renderHome;

    // Salir de un test en curso al navegar fuera del quiz
    if (name !== 'quiz' && name !== 'resultado' && session && !session.finished) {
      session = null;
      stopTimer();
    }

    document.querySelectorAll('.topnav button').forEach(function (b) {
      var target = b.dataset.go;
      var active = target === name ||
        (target === 'temario' && name === 'tema') ||
        (target === 'tests' && (name === 'quiz' || name === 'resultado') && session && session.kind !== 'examen') ||
        (target === 'examen' && (name === 'quiz' || name === 'resultado') && session && session.kind === 'examen');
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });

    window.scrollTo(0, 0);
    fn(arg);
  }

  window.addEventListener('hashchange', route);

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-go]');
    if (el) { ev.preventDefault(); go(el.dataset.go, el.dataset.arg || null); }
  });

  /* -------------------------------------------------------
     7. Vista: Inicio
     ------------------------------------------------------- */
  function renderHome() {
    var g = globalProgress();
    var lastExam = store.exams[store.exams.length - 1];
    var failed = failedQuestions().length;

    var html = '' +
      '<section class="hero">' +
        '<h1>Prepara tu PER</h1>' +
        '<p>Las <b>11 unidades teóricas</b> del temario oficial, con apuntes de estudio y ' +
        '<b>' + ALL.length + ' preguntas</b> tipo test con explicación en cada respuesta.</p>' +
        '<div class="btn-row" style="margin-top:1rem">' +
          '<button class="btn btn-primary" data-go="tests">Hacer un test</button>' +
          '<button class="btn btn-sea" data-go="examen">Simulacro de examen</button>' +
          '<button class="btn" data-go="temario">Leer la teoría</button>' +
        '</div>' +
      '</section>' +

      '<div class="grid grid-4">' +
        stat(g.pct + '%', 'Dominado') +
        stat(g.seen + '/' + g.total, 'Vistas') +
        stat(g.accuracy + '%', 'Aciertos') +
        stat(failed, 'Por repasar') +
      '</div>';

    if (failed > 0) {
      html += '<div class="card" style="margin-top:1rem">' +
        '<h3 style="margin-bottom:.35rem">Tienes ' + failed + ' pregunta' + (failed === 1 ? '' : 's') + ' fallada' + (failed === 1 ? '' : 's') + '</h3>' +
        '<p class="muted small" style="margin-bottom:.8rem">Repasarlas es la forma más rápida de subir la nota.</p>' +
        '<button class="btn btn-primary" id="goFails">Repasar mis fallos</button>' +
      '</div>';
    }

    if (lastExam) {
      html += '<div class="card" style="margin-top:1rem">' +
        '<div class="quiz-head" style="margin-bottom:.5rem">' +
          '<div><b>Último simulacro</b><div class="quiz-sub">' + fmtDate(lastExam.date) + '</div></div>' +
          '<span class="chip ' + (lastExam.passed ? 'ok' : 'bad') + '">' + (lastExam.passed ? 'APTO' : 'NO APTO') + '</span>' +
        '</div>' +
        '<p class="muted small" style="margin-bottom:0">' + lastExam.correct + ' aciertos de ' + lastExam.total + '.</p>' +
      '</div>';
    }

    html += '<div class="section-title"><h2>Temario</h2><span>' + UNITS.length + ' unidades</span></div>' +
      '<div class="grid grid-2">' + UNITS.map(unitCard).join('') + '</div>' +

      '<div class="card" style="margin-top:1.5rem">' +
        '<h3>Cómo es el examen oficial</h3>' +
        '<p class="small muted">Examen teórico tipo test de <b>' + EXAM.total + ' preguntas</b> con 4 opciones y una sola correcta. ' +
        'Duración máxima <b>' + EXAM.minutes + ' minutos</b>. Se necesitan <b>' + EXAM.minCorrect + ' aciertos</b> como mínimo, ' +
        'y además no se puede superar el máximo de errores en las materias eliminatorias: ' +
        '<b>Balizamiento (2)</b>, <b>RIPA (5)</b> y <b>Carta de navegación (2)</b>.</p>' +
        '<div class="tablewrap"><table class="breakdown">' +
          '<thead><tr><th>Materia</th><th class="num">Preguntas</th><th class="num">Errores máx.</th></tr></thead><tbody>' +
          UNITS.map(function (u) {
            return '<tr><td>' + u.num + '. ' + esc(u.name) + '</td><td class="num">' + u.examQ + '</td>' +
                   '<td class="num">' + (u.maxErr === null ? '—' : u.maxErr) + '</td></tr>';
          }).join('') +
          '<tr><td><b>Total</b></td><td class="num"><b>' + EXAM.total + '</b></td><td class="num">—</td></tr>' +
        '</tbody></table></div>' +
      '</div>';

    view.innerHTML = html;
    var gf = document.getElementById('goFails');
    if (gf) gf.addEventListener('click', function () { startFailsReview(); });
  }

  function stat(big, label) {
    return '<div class="stat"><b>' + big + '</b><span>' + label + '</span></div>';
  }

  function unitCard(u) {
    var p = unitProgress(u);
    var elim = u.maxErr !== null;
    return '<button class="unit" type="button" data-go="tema" data-arg="' + u.id + '">' +
      '<div class="unit-head">' +
        '<span class="unit-num' + (elim ? ' elim' : '') + '">UT' + u.num + '</span>' +
        '<span class="unit-name">' + esc(u.name) + '</span>' +
      '</div>' +
      '<div class="bar"><i style="width:' + p.pct + '%"></i></div>' +
      '<div class="unit-meta">' +
        '<span>' + u.count + ' preguntas</span>' +
        '<span>' + p.pct + '% dominado</span>' +
        (elim ? '<span class="elim">eliminatoria · máx. ' + u.maxErr + ' errores</span>' : '') +
        (p.failing ? '<span style="color:var(--bad)">' + p.failing + ' por repasar</span>' : '') +
      '</div>' +
    '</button>';
  }

  /* -------------------------------------------------------
     8. Vista: Temario y unidad
     ------------------------------------------------------- */
  function renderTemario() {
    view.innerHTML =
      '<h1>Teoría</h1>' +
      '<p class="muted">Apuntes de las 11 unidades teóricas del temario oficial. Al final de cada unidad puedes lanzar un test solo de ese tema.</p>' +
      '<div class="grid grid-2" style="margin-top:1.25rem">' + UNITS.map(unitCard).join('') + '</div>';
  }

  function renderTema(id) {
    var u = unitById(id);
    if (!u) { go('temario'); return; }
    var p = unitProgress(u);
    var body = THEORY[u.id] || '<p class="muted">Apuntes no disponibles para esta unidad.</p>';

    view.innerHTML =
      '<button class="btn btn-sm btn-ghost" data-go="temario">← Volver al temario</button>' +
      '<h1 style="margin-top:.9rem">UT' + u.num + '. ' + esc(u.name) + '</h1>' +
      '<p class="muted small">' + u.count + ' preguntas en el banco · ' + u.examQ + ' preguntas en el examen oficial' +
      (u.maxErr !== null ? ' · <b style="color:var(--bad)">materia eliminatoria: máximo ' + u.maxErr + ' errores</b>' : '') + '</p>' +
      '<div class="bar" style="margin:.8rem 0 1.4rem"><i style="width:' + p.pct + '%"></i></div>' +
      '<article class="card theory">' + body + '</article>' +
      '<div class="card" style="margin-top:1rem">' +
        '<h3>¿Lo tienes claro?</h3>' +
        '<p class="muted small">Pon a prueba esta unidad con preguntas tipo examen.</p>' +
        '<div class="btn-row">' +
          '<button class="btn btn-primary" id="t10">Test rápido (10)</button>' +
          '<button class="btn" id="t25">Test largo (25)</button>' +
          '<button class="btn" id="tall">Todas (' + u.count + ')</button>' +
        '</div>' +
      '</div>';

    document.getElementById('t10').addEventListener('click', function () { startTest([u.id], 10, false); });
    document.getElementById('t25').addEventListener('click', function () { startTest([u.id], Math.min(25, u.count), false); });
    document.getElementById('tall').addEventListener('click', function () { startTest([u.id], u.count, false); });
  }

  /* -------------------------------------------------------
     9. Vista: Configurar test
     ------------------------------------------------------- */
  function renderTests() {
    var failed = failedQuestions().length;

    view.innerHTML =
      '<h1>Tests</h1>' +
      '<p class="muted">Elige los temas y cuántas preguntas quieres. Las preguntas que no has visto nunca y las que has fallado salen primero.</p>' +

      '<div class="card" style="margin-top:1.25rem">' +
        '<h3>Test personalizado</h3>' +
        '<div id="unitPicks" style="margin:.8rem 0">' +
          UNITS.map(function (u) {
            return '<label class="check"><input type="checkbox" value="' + u.id + '" checked> ' +
              'UT' + u.num + '. ' + esc(u.name) + ' <span class="muted small">(' + u.count + ')</span></label>';
          }).join('') +
        '</div>' +
        '<div class="btn-row" style="margin-bottom:1rem">' +
          '<button class="btn btn-sm" id="selAll">Marcar todas</button>' +
          '<button class="btn btn-sm" id="selNone">Desmarcar todas</button>' +
        '</div>' +
        '<label class="field">Número de preguntas' +
          '<select id="numQ">' +
            '<option value="10">10 preguntas</option>' +
            '<option value="20" selected>20 preguntas</option>' +
            '<option value="30">30 preguntas</option>' +
            '<option value="45">45 preguntas</option>' +
            '<option value="60">60 preguntas</option>' +
            '<option value="0">Todas las disponibles</option>' +
          '</select>' +
        '</label>' +
        '<label class="check"><input type="checkbox" id="instant" checked> Corregir cada pregunta al momento</label>' +
        '<button class="btn btn-primary btn-block" id="startCustom" style="margin-top:.8rem">Empezar test</button>' +
        '<p class="small muted center" id="poolInfo" style="margin:.6rem 0 0"></p>' +
      '</div>' +

      '<div class="section-title"><h2>Atajos</h2></div>' +
      '<div class="grid grid-2">' +
        '<button class="unit" type="button" id="qFails">' +
          '<div class="unit-head"><span class="unit-num" style="background:var(--bad-soft);color:var(--bad)">↺</span>' +
          '<span class="unit-name">Repasar mis fallos</span></div>' +
          '<div class="unit-meta"><span>' + failed + ' pregunta' + (failed === 1 ? '' : 's') + ' pendiente' + (failed === 1 ? '' : 's') + '</span></div>' +
        '</button>' +
        '<button class="unit" type="button" id="qNew">' +
          '<div class="unit-head"><span class="unit-num" style="background:var(--sea-soft);color:var(--sea)">★</span>' +
          '<span class="unit-name">Preguntas nuevas</span></div>' +
          '<div class="unit-meta"><span>Solo las que no has visto todavía</span></div>' +
        '</button>' +
        '<button class="unit" type="button" id="qRipa">' +
          '<div class="unit-head"><span class="unit-num">UT6</span>' +
          '<span class="unit-name">Intensivo RIPA</span></div>' +
          '<div class="unit-meta"><span>La materia con más peso del examen</span></div>' +
        '</button>' +
        '<button class="unit" type="button" id="qBaliz">' +
          '<div class="unit-head"><span class="unit-num">UT5</span>' +
          '<span class="unit-name">Intensivo balizamiento</span></div>' +
          '<div class="unit-meta"><span>Solo se permiten 2 errores en el examen</span></div>' +
        '</button>' +
      '</div>';

    var picks = document.getElementById('unitPicks');
    var numQ = document.getElementById('numQ');

    function selected() {
      return Array.prototype.slice.call(picks.querySelectorAll('input:checked'))
        .map(function (i) { return i.value; });
    }
    function refreshInfo() {
      var n = selected().reduce(function (a, id) { return a + unitById(id).count; }, 0);
      document.getElementById('poolInfo').textContent = n + ' preguntas disponibles con esta selección';
      document.getElementById('startCustom').disabled = n === 0;
    }

    picks.addEventListener('change', refreshInfo);
    document.getElementById('selAll').addEventListener('click', function () {
      picks.querySelectorAll('input').forEach(function (i) { i.checked = true; }); refreshInfo();
    });
    document.getElementById('selNone').addEventListener('click', function () {
      picks.querySelectorAll('input').forEach(function (i) { i.checked = false; }); refreshInfo();
    });
    document.getElementById('startCustom').addEventListener('click', function () {
      var ids = selected();
      if (!ids.length) return;
      var n = parseInt(numQ.value, 10);
      var pool = ids.reduce(function (a, id) { return a + unitById(id).count; }, 0);
      startTest(ids, n === 0 ? pool : Math.min(n, pool), !document.getElementById('instant').checked);
    });

    document.getElementById('qFails').addEventListener('click', startFailsReview);
    document.getElementById('qNew').addEventListener('click', startNewReview);
    document.getElementById('qRipa').addEventListener('click', function () { startTest(['ut06'], 30, false); });
    document.getElementById('qBaliz').addEventListener('click', function () { startTest(['ut05'], 25, false); });

    refreshInfo();
  }

  /* -------------------------------------------------------
     10. Arranque de sesiones
     ------------------------------------------------------- */
  function startTest(unitIds, n, deferred) {
    var pool = unitIds.reduce(function (a, id) { return a.concat(unitById(id).questions); }, []);
    var chosen = pick(pool, n);
    if (!chosen.length) return;
    session = {
      kind: 'test',
      title: unitIds.length === 1 ? 'UT' + unitById(unitIds[0]).num + '. ' + unitById(unitIds[0]).name : 'Test personalizado',
      questions: shuffle(chosen).map(prepare),
      i: 0,
      deferred: !!deferred,
      finished: false,
      start: Date.now(),
      limit: null
    };
    go('quiz');
  }

  function startFailsReview() {
    var pool = failedQuestions();
    if (!pool.length) {
      alert('No tienes preguntas falladas pendientes. ¡Buen trabajo!');
      return;
    }
    session = {
      kind: 'test',
      title: 'Repaso de fallos',
      questions: shuffle(pool).slice(0, 40).map(prepare),
      i: 0, deferred: false, finished: false, start: Date.now(), limit: null
    };
    go('quiz');
  }

  function startNewReview() {
    var pool = ALL.filter(function (q) { return !store.stats[q.id]; });
    if (!pool.length) {
      alert('¡Ya has visto todas las preguntas del banco! Prueba con "Repasar mis fallos".');
      return;
    }
    session = {
      kind: 'test',
      title: 'Preguntas nuevas',
      questions: shuffle(pool).slice(0, 25).map(prepare),
      i: 0, deferred: false, finished: false, start: Date.now(), limit: null
    };
    go('quiz');
  }

  function startExam() {
    var qs = [];
    UNITS.forEach(function (u) {
      var take = Math.min(u.examQ, u.count);
      qs = qs.concat(pick(u.questions, take));
    });
    // Si alguna unidad no tuviera preguntas suficientes, completamos al azar.
    if (qs.length < EXAM.total) {
      var used = {}; qs.forEach(function (q) { used[q.id] = 1; });
      var rest = shuffle(ALL.filter(function (q) { return !used[q.id]; }));
      qs = qs.concat(rest.slice(0, EXAM.total - qs.length));
    }
    session = {
      kind: 'examen',
      title: 'Simulacro de examen oficial',
      questions: qs.map(prepare),   // se mantiene el orden por materias, como en el examen real
      i: 0,
      deferred: true,
      finished: false,
      start: Date.now(),
      limit: EXAM.minutes * 60
    };
    go('quiz');
  }

  /* -------------------------------------------------------
     11. Vista: Examen (portada)
     ------------------------------------------------------- */
  function renderExamen() {
    var history = store.exams.slice().reverse();
    var passed = store.exams.filter(function (e) { return e.passed; }).length;

    view.innerHTML =
      '<h1>Simulacro de examen</h1>' +
      '<p class="muted">Réplica del examen teórico oficial: ' + EXAM.total + ' preguntas repartidas por materias según el ' +
      'RD 875/2014, ' + EXAM.minutes + ' minutos de tiempo y corrección con los criterios reales.</p>' +

      '<div class="card" style="margin-top:1.25rem">' +
        '<h3>Criterios de corrección</h3>' +
        '<ul class="small muted" style="padding-left:1.1rem;margin-bottom:1rem">' +
          '<li>Mínimo <b>' + EXAM.minCorrect + ' aciertos</b> de ' + EXAM.total + '.</li>' +
          '<li>Balizamiento: máximo <b>2 errores</b> de 5.</li>' +
          '<li>RIPA: máximo <b>5 errores</b> de 10.</li>' +
          '<li>Carta de navegación: máximo <b>2 errores</b> de 6.</li>' +
          '<li>No se penalizan las respuestas en blanco, pero cuentan como error.</li>' +
        '</ul>' +
        '<button class="btn btn-sea btn-block" id="startExam">Empezar el examen</button>' +
      '</div>' +

      '<div class="section-title"><h2>Historial</h2>' +
        '<span>' + store.exams.length + ' realizado' + (store.exams.length === 1 ? '' : 's') +
        (store.exams.length ? ' · ' + passed + ' apto' + (passed === 1 ? '' : 's') : '') + '</span></div>' +
      (history.length
        ? '<div class="card"><div class="tablewrap"><table class="breakdown"><thead><tr>' +
            '<th>Fecha</th><th class="num">Aciertos</th><th class="num">Resultado</th></tr></thead><tbody>' +
            history.map(function (e) {
              return '<tr><td>' + fmtDate(e.date) + '</td><td class="num">' + e.correct + '/' + e.total + '</td>' +
                '<td class="num"><span class="chip ' + (e.passed ? 'ok' : 'bad') + '">' + (e.passed ? 'APTO' : 'NO APTO') + '</span></td></tr>';
            }).join('') +
          '</tbody></table></div></div>'
        : '<div class="empty"><p>Todavía no has hecho ningún simulacro.</p></div>');

    document.getElementById('startExam').addEventListener('click', startExam);
  }

  /* -------------------------------------------------------
     12. Vista: Quiz
     ------------------------------------------------------- */
  var timerId = null;

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function renderQuiz() {
    if (!session) { go('home'); return; }
    if (session.finished) { go('resultado'); return; }

    var q = session.questions[session.i];
    var total = session.questions.length;
    var answered = session.questions.filter(function (x) { return x.answer !== null; }).length;

    var html = '' +
      '<div class="quiz-head">' +
        '<div>' +
          '<div class="quiz-title">' + esc(session.title) + '</div>' +
          '<div class="quiz-sub">Pregunta ' + (session.i + 1) + ' de ' + total +
            (session.kind === 'examen' ? ' · ' + answered + ' contestadas' : '') + '</div>' +
        '</div>' +
        (session.limit ? '<div class="quiz-timer" id="timer">--:--</div>' : '') +
      '</div>' +
      '<div class="bar bar-accent" style="margin-bottom:1.1rem"><i style="width:' + Math.round((session.i) / total * 100) + '%"></i></div>' +

      '<div class="card">' +
        '<div class="qtag">' + esc(unitById(q.unit).name) + '</div>' +
        '<div class="qtext">' + q.text + '</div>' +
        '<div class="options" id="options">' +
          q.options.map(function (o, i) {
            return '<button class="opt" type="button" data-i="' + i + '">' +
              '<span class="opt-key">' + LETTERS[i] + '</span>' +
              '<span class="opt-text">' + o + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="explainSlot"></div>' +
        '<div class="quiz-foot">' +
          '<button class="btn btn-sm btn-ghost" id="prevQ"' + (session.i === 0 ? ' disabled' : '') + '>← Anterior</button>' +
          '<div class="btn-row">' +
            '<button class="btn btn-sm btn-ghost" id="quitQ">Salir</button>' +
            '<button class="btn btn-sm btn-primary" id="nextQ">' +
              (session.i === total - 1 ? 'Terminar y corregir' : 'Siguiente →') +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="qgrid" id="qgrid">' +
        session.questions.map(function (x, i) {
          var cls = [];
          if (i === session.i) cls.push('current');
          if (x.answer !== null) {
            if (session.deferred) cls.push('answered');
            else cls.push(x.answer === x.correct ? 'ok' : 'ko');
          }
          return '<button type="button" class="' + cls.join(' ') + '" data-i="' + i + '">' + (i + 1) + '</button>';
        }).join('') +
      '</div>';

    view.innerHTML = html;

    // Estado ya respondido (al volver atrás o en modo inmediato)
    if (q.answer !== null && !session.deferred) paintAnswer(q);
    else if (q.answer !== null && session.deferred) {
      view.querySelectorAll('.opt')[q.answer].classList.add('selected');
    }

    view.querySelectorAll('.opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.dataset.i, 10);
        if (!session.deferred && q.answer !== null) return; // ya corregida
        q.answer = i;
        if (session.deferred) {
          view.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('selected'); });
          btn.classList.add('selected');
          updateGrid();
        } else {
          record(q.id, i === q.correct);
          paintAnswer(q);
          updateGrid();
        }
      });
    });

    document.getElementById('prevQ').addEventListener('click', function () {
      if (session.i > 0) { session.i--; renderQuiz(); }
    });
    document.getElementById('nextQ').addEventListener('click', nextQuestion);
    document.getElementById('quitQ').addEventListener('click', function () {
      if (confirm('¿Salir del test? Se perderá el progreso de esta sesión.')) {
        session = null; stopTimer(); go('home');
      }
    });
    document.getElementById('qgrid').addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-i]');
      if (!b) return;
      session.i = parseInt(b.dataset.i, 10);
      renderQuiz();
    });

    document.addEventListener('keydown', onKey);
    startTimerIfNeeded();
  }

  function onKey(ev) {
    if (!session || session.finished) return;
    if (!/^\/?#?\/quiz/.test(location.hash)) return;
    var k = ev.key.toLowerCase();
    var map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (k in map) {
      var opts = view.querySelectorAll('.opt');
      if (opts[map[k]]) { opts[map[k]].click(); ev.preventDefault(); }
    } else if (ev.key === 'Enter' || ev.key === 'ArrowRight') {
      var n = document.getElementById('nextQ'); if (n) { n.click(); ev.preventDefault(); }
    } else if (ev.key === 'ArrowLeft') {
      var p = document.getElementById('prevQ'); if (p && !p.disabled) { p.click(); ev.preventDefault(); }
    }
  }

  function paintAnswer(q) {
    var opts = view.querySelectorAll('.opt');
    opts.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.correct) b.classList.add('right');
      else if (i === q.answer) b.classList.add('wrong');
    });
    var ok = q.answer === q.correct;
    document.getElementById('explainSlot').innerHTML =
      '<div class="explain ' + (ok ? 'right' : 'wrong') + '">' +
        '<b>' + (ok ? '✓ Correcto' : '✗ Incorrecto — la respuesta es ' + LETTERS[q.correct]) + '</b>' +
        (q.explain ? q.explain : '') +
      '</div>';
  }

  function updateGrid() {
    var grid = document.getElementById('qgrid');
    if (!grid) return;
    grid.querySelectorAll('button').forEach(function (b, i) {
      var x = session.questions[i];
      b.className = '';
      if (i === session.i) b.classList.add('current');
      if (x.answer !== null) {
        if (session.deferred) b.classList.add('answered');
        else b.classList.add(x.answer === x.correct ? 'ok' : 'ko');
      }
    });
  }

  function nextQuestion() {
    var q = session.questions[session.i];
    if (!session.deferred && q.answer === null) return; // hay que contestar antes de avanzar
    if (session.i < session.questions.length - 1) {
      session.i++;
      renderQuiz();
    } else {
      finish();
    }
  }

  function startTimerIfNeeded() {
    stopTimer();
    if (!session.limit) return;
    var el = document.getElementById('timer');
    function tick() {
      var left = session.limit - Math.floor((Date.now() - session.start) / 1000);
      if (left <= 0) { stopTimer(); finish(true); return; }
      if (el) {
        el.textContent = fmtTime(left);
        el.classList.toggle('low', left < 300);
      }
    }
    tick();
    timerId = setInterval(tick, 1000);
  }

  /* -------------------------------------------------------
     13. Corrección y resultado
     ------------------------------------------------------- */
  function finish(byTimeout) {
    stopTimer();
    document.removeEventListener('keydown', onKey);

    // En modo diferido registramos ahora todas las respuestas
    if (session.deferred) {
      session.questions.forEach(function (q) {
        if (q.answer !== null) record(q.id, q.answer === q.correct);
        else record(q.id, false);
      });
    }

    var correct = session.questions.filter(function (q) { return q.answer === q.correct; }).length;
    var total = session.questions.length;

    var breakdown = {};
    session.questions.forEach(function (q) {
      var b = breakdown[q.unit] || (breakdown[q.unit] = { n: 0, ok: 0, ko: 0 });
      b.n++;
      if (q.answer === q.correct) b.ok++; else b.ko++;
    });

    session.finished = true;
    session.correct = correct;
    session.byTimeout = !!byTimeout;
    session.breakdown = breakdown;
    session.elapsed = Math.floor((Date.now() - session.start) / 1000);

    if (session.kind === 'examen') {
      var reasons = [];
      if (correct < EXAM.minCorrect) reasons.push('No llegas al mínimo de ' + EXAM.minCorrect + ' aciertos.');
      UNITS.forEach(function (u) {
        if (u.maxErr === null) return;
        var b = breakdown[u.id];
        if (b && b.ko > u.maxErr) {
          reasons.push(u.name + ': ' + b.ko + ' errores (máximo permitido ' + u.maxErr + ').');
        }
      });
      session.passed = reasons.length === 0;
      session.reasons = reasons;
      store.exams.push({
        date: Date.now(), correct: correct, total: total,
        passed: session.passed, elapsed: session.elapsed
      });
      if (store.exams.length > 50) store.exams = store.exams.slice(-50);
      save();
    }

    go('resultado');
  }

  function renderResultado() {
    if (!session || !session.finished) { go('home'); return; }

    var correct = session.correct;
    var total = session.questions.length;
    var pct = Math.round(correct / total * 100);
    var isExam = session.kind === 'examen';

    var html = '<div class="card result-hero">';

    if (isExam) {
      html += '<span class="verdict ' + (session.passed ? 'apto' : 'noapto') + '">' +
        (session.passed ? 'Apto' : 'No apto') + '</span>';
    }

    html += '<div class="result-score">' + correct + '<span style="font-size:1.4rem;color:var(--ink-faint)">/' + total + '</span></div>' +
      '<p class="muted" style="margin:.4rem 0 0">' + pct + '% de aciertos · ' + fmtTime(session.elapsed) + ' empleados' +
      (session.byTimeout ? ' · <b style="color:var(--bad)">se acabó el tiempo</b>' : '') + '</p>';

    if (isExam && session.reasons && session.reasons.length) {
      html += '<div class="explain wrong" style="text-align:left;margin-top:1rem"><b>Motivos:</b>' +
        '<ul style="margin:.3rem 0 0;padding-left:1.1rem">' +
        session.reasons.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>';
    }
    if (isExam && session.passed) {
      html += '<div class="explain right" style="text-align:left;margin-top:1rem">' +
        'Cumples el mínimo de aciertos y no superas el límite de errores en ninguna materia eliminatoria.</div>';
    }

    html += '</div>';

    // Desglose por materias
    html += '<div class="card" style="margin-top:1rem"><h3>Por materias</h3><div class="tablewrap"><table class="breakdown">' +
      '<thead><tr><th>Materia</th><th class="num">Aciertos</th><th class="num">Fallos</th>' +
      (isExam ? '<th class="num">Límite</th>' : '') + '</tr></thead><tbody>';

    UNITS.forEach(function (u) {
      var b = session.breakdown[u.id];
      if (!b) return;
      var fail = isExam && u.maxErr !== null && b.ko > u.maxErr;
      html += '<tr' + (fail ? ' class="fail"' : '') + '>' +
        '<td>' + u.num + '. ' + esc(u.name) + '</td>' +
        '<td class="num">' + b.ok + '/' + b.n + '</td>' +
        '<td class="num">' + b.ko + '</td>' +
        (isExam ? '<td class="num">' + (u.maxErr === null ? '—' : u.maxErr) + '</td>' : '') +
      '</tr>';
    });
    html += '</tbody></table></div></div>';

    // Revisión de fallos
    var wrong = session.questions.filter(function (q) { return q.answer !== q.correct; });
    if (wrong.length) {
      html += '<div class="section-title"><h2>Revisión de fallos</h2><span>' + wrong.length + '</span></div>';
      wrong.forEach(function (q) {
        html += '<div class="card" style="margin-bottom:.75rem">' +
          '<div class="qtag">' + esc(unitById(q.unit).name) + '</div>' +
          '<div class="qtext" style="font-size:.98rem">' + q.text + '</div>' +
          '<p class="small" style="margin:.2rem 0"><span class="chip bad">Tu respuesta</span> ' +
            (q.answer === null ? '<i class="muted">en blanco</i>' : LETTERS[q.answer] + ') ' + q.options[q.answer]) + '</p>' +
          '<p class="small" style="margin:.2rem 0"><span class="chip ok">Correcta</span> ' +
            LETTERS[q.correct] + ') ' + q.options[q.correct] + '</p>' +
          (q.explain ? '<div class="explain">' + q.explain + '</div>' : '') +
        '</div>';
      });
    } else {
      html += '<div class="card center" style="margin-top:1rem"><h3 style="margin:0">Pleno. Ni un fallo.</h3></div>';
    }

    html += '<div class="btn-row" style="margin-top:1.25rem">' +
      (isExam
        ? '<button class="btn btn-sea" id="again">Otro simulacro</button>'
        : '<button class="btn btn-primary" id="again">Otro test igual</button>') +
      (wrong.length ? '<button class="btn" id="redoWrong">Repetir solo los fallos</button>' : '') +
      '<button class="btn btn-ghost" data-go="home">Inicio</button>' +
    '</div>';

    view.innerHTML = html;

    document.getElementById('again').addEventListener('click', function () {
      if (isExam) startExam();
      else {
        var ids = {};
        session.questions.forEach(function (q) { ids[q.unit] = 1; });
        startTest(Object.keys(ids), session.questions.length, session.deferred);
      }
    });
    var rw = document.getElementById('redoWrong');
    if (rw) rw.addEventListener('click', function () {
      session = {
        kind: 'test', title: 'Repetición de fallos',
        questions: shuffle(wrong.map(function (q) { return q.ref; })).map(prepare),
        i: 0, deferred: false, finished: false, start: Date.now(), limit: null
      };
      go('quiz');
    });
  }

  /* -------------------------------------------------------
     14. Vista: Progreso
     ------------------------------------------------------- */
  function renderProgreso() {
    var g = globalProgress();
    var exams = store.exams;
    var passed = exams.filter(function (e) { return e.passed; }).length;

    var html =
      '<h1>Progreso</h1>' +
      '<div class="grid grid-4" style="margin-top:1rem">' +
        stat(g.pct + '%', 'Dominado') +
        stat(g.seen + '/' + g.total, 'Preguntas vistas') +
        stat(g.accuracy + '%', 'Acierto global') +
        stat(exams.length ? passed + '/' + exams.length : '—', 'Simulacros aptos') +
      '</div>' +

      '<div class="section-title"><h2>Por unidad</h2></div>' +
      '<div class="card"><div class="tablewrap"><table class="breakdown"><thead><tr>' +
        '<th>Unidad</th><th class="num">Vistas</th><th class="num">Dominadas</th><th class="num">Por repasar</th><th class="num">%</th>' +
      '</tr></thead><tbody>' +
      UNITS.map(function (u) {
        var p = unitProgress(u);
        return '<tr><td>' + u.num + '. ' + esc(u.name) + '</td>' +
          '<td class="num">' + p.seen + '/' + p.total + '</td>' +
          '<td class="num">' + p.mastered + '</td>' +
          '<td class="num"' + (p.failing ? ' style="color:var(--bad)"' : '') + '>' + p.failing + '</td>' +
          '<td class="num">' + p.pct + '%</td></tr>';
      }).join('') +
      '</tbody></table></div></div>';

    var failed = failedQuestions();
    html += '<div class="section-title"><h2>Preguntas por repasar</h2><span>' + failed.length + '</span></div>';
    if (failed.length) {
      html += '<div class="card">' +
        '<p class="muted small">Son las preguntas cuya última respuesta fue incorrecta. Dejan la lista cuando las aciertas.</p>' +
        '<button class="btn btn-primary" id="revFails">Repasarlas ahora</button>' +
      '</div>';
    } else {
      html += '<div class="empty"><p>No tienes preguntas pendientes de repaso.</p></div>';
    }

    html += '<div class="section-title"><h2>Datos</h2></div>' +
      '<div class="card">' +
        '<p class="muted small">Tu progreso se guarda solo en este navegador (localStorage). Si borras los datos del navegador, se pierde.</p>' +
        '<div class="btn-row">' +
          '<button class="btn btn-sm" id="exportData">Exportar copia</button>' +
          '<button class="btn btn-sm" id="importData">Importar copia</button>' +
          '<button class="btn btn-sm" id="resetData" style="color:var(--bad)">Borrar todo</button>' +
        '</div>' +
        '<input type="file" id="importFile" accept="application/json" hidden>' +
      '</div>';

    view.innerHTML = html;

    var rf = document.getElementById('revFails');
    if (rf) rf.addEventListener('click', startFailsReview);

    document.getElementById('exportData').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'per-progreso-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    document.getElementById('importData').addEventListener('click', function () {
      document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', function (ev) {
      var f = ev.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var data = JSON.parse(r.result);
          if (!data || typeof data !== 'object') throw new Error('formato');
          store.stats = data.stats || {};
          store.exams = data.exams || [];
          save();
          alert('Progreso importado correctamente.');
          renderProgreso();
        } catch (e) { alert('El archivo no tiene un formato válido.'); }
      };
      r.readAsText(f);
    });

    document.getElementById('resetData').addEventListener('click', function () {
      if (!confirm('Se borrará todo tu progreso y el historial de simulacros. ¿Seguro?')) return;
      store.stats = {}; store.exams = [];
      save();
      renderProgreso();
    });
  }

  /* -------------------------------------------------------
     15. Arranque
     ------------------------------------------------------- */
  window.addEventListener('beforeunload', function (e) {
    if (session && !session.finished && session.questions.some(function (q) { return q.answer !== null; })) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  route();
})();
