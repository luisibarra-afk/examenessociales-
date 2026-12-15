/**
 * Examen Tercer Parcial — Ciencias Sociales I (CBTis 179)
 * Examen autocalificable de 20 preguntas (propósitos formativos 1 a 4).
 * La calificación se calcula en el servidor (las respuestas correctas nunca
 * se envían al navegador del alumno) y cada intento se guarda en la hoja
 * "Resultados 3er parcial".
 * El examen vale el 30% del parcial: se registra la calificación (0–10) y los
 * puntos que aporta (0–3).
 * Todo el proyecto vive en este único archivo: no hace falta crear archivos HTML.
 */

const CONFIG = {
  TITLE: 'Examen Tercer Parcial — Ciencias Sociales I',
  SUBTITLE: 'Primer semestre · Mecatrónica · Turno vespertino',
  SHEET_NAME: 'Resultados 3er parcial',
  WEIGHT: 0.30,           // el examen vale 30% de la calificación del parcial
  EXAM_OPEN: true,        // false = el examen deja de aceptar respuestas
  ALLOW_RETAKE: false,    // false = un solo intento por nombre
  SHOW_REVIEW: true       // true = al terminar, el alumno ve qué preguntas acertó (no ve la respuesta correcta)
};

// answer = índice de la opción correcta (0 = a, 1 = b, 2 = c, 3 = d)
// Propósito 1: P1–P5 · Propósito 2: P6–P15 · Propósito 3: P16–P18 · Propósito 4: P19–P20
// Clave impresa: 1-C 2-A 3-D 4-B 5-D 6-C 7-A 8-B 9-C 10-D 11-A 12-C 13-B 14-D 15-A 16-D 17-C 18-A 19-B 20-B
// (en línea las preguntas se barajan por alumno y la correcta queda 5 veces en cada letra)
const QUESTIONS = [
  {
    id: 1,
    text: 'El Estado está formado por tres elementos. ¿Cuáles son?',
    options: [
      'Escuelas, hospitales y carreteras.',
      'Presidente, diputados y jueces.',
      'Población, territorio y gobierno.',
      'Bandera, himno y escudo.'
    ],
    answer: 2   // C
  },
  {
    id: 2,
    text: 'La principal tarea del Estado es:',
    options: [
      'Organizar la vida de la población y proteger sus derechos.',
      'Vender productos a otros países para que haya más dinero.',
      'Decidir la religión y las costumbres que debe seguir cada persona.',
      'Ganar dinero para los gobernantes y sus familias.'
    ],
    answer: 0   // A
  },
  {
    id: 3,
    text: 'Que el Estado sea garante de los derechos humanos significa que:',
    options: [
      'Solo algunas personas tienen derechos, según lo que decida el gobierno.',
      'Los derechos se tienen que comprar o pagar en una oficina de gobierno.',
      'Cada persona debe defender sus derechos sola, sin ayuda del gobierno.',
      'Debe respetar, proteger y hacer cumplir los derechos de todas las personas.'
    ],
    answer: 3   // D
  },
  {
    id: 4,
    text: '¿Cuál es la ley más importante del sistema jurídico mexicano?',
    options: [
      'El reglamento de tránsito de cada ciudad del país.',
      'La Constitución Política de los Estados Unidos Mexicanos.',
      'El reglamento escolar que tiene cada escuela del país.',
      'La Ley Federal del Trabajo, para empleados y patrones.'
    ],
    answer: 1   // B
  },
  {
    id: 5,
    text: 'En México, el poder que se encarga de hacer las leyes es el:',
    options: [
      'Poder Ejecutivo (Presidencia de la República)',
      'Poder Judicial (Suprema Corte de Justicia)',
      'Poder Militar (Ejército y Marina)',
      'Poder Legislativo (Congreso de la Unión)'
    ],
    answer: 3   // D
  },
  {
    id: 6,
    text: 'En México, una persona es ciudadana cuando:',
    options: [
      'Nace en cualquier país del mundo, sin importar dónde.',
      'Termina la secundaria y entra al bachillerato.',
      'Cumple 18 años y tiene un modo honesto de vivir.',
      'Consigue su primer trabajo y empieza a ganar dinero.'
    ],
    answer: 2   // C
  },
  {
    id: 7,
    text: 'Votar en las elecciones y poder ser candidato son derechos de la ciudadanía:',
    options: [
      'Política',
      'Cultural',
      'Económica',
      'Civil'
    ],
    answer: 0   // A
  },
  {
    id: 8,
    text: 'Expresar tus ideas libremente y viajar por todo el país son derechos de la ciudadanía:',
    options: [
      'Económica',
      'Civil',
      'Política',
      'Cultural'
    ],
    answer: 1   // B
  },
  {
    id: 9,
    text: 'Tener un trabajo digno con un salario justo es un derecho de la ciudadanía:',
    options: [
      'Cultural',
      'Política',
      'Económica',
      'Civil'
    ],
    answer: 2   // C
  },
  {
    id: 10,
    text: 'Hablar tu lengua indígena y conservar las tradiciones de tu comunidad es un derecho de la ciudadanía:',
    options: [
      'Política',
      'Económica',
      'Civil',
      'Cultural'
    ],
    answer: 3   // D
  },
  {
    id: 11,
    text: 'En la democracia representativa, los ciudadanos:',
    options: [
      'Eligen con su voto a diputados y senadores que deciden por ellos.',
      'No pueden votar, porque las decisiones las toma solo el presidente.',
      'Deciden todo directamente en asambleas, sin necesidad de un gobierno.',
      'Obedecen a un rey que hereda el poder de su familia.'
    ],
    answer: 0   // A
  },
  {
    id: 12,
    text: 'Una consulta popular, donde la gente vota directamente si se hace o no una obra, es un ejemplo de democracia:',
    options: [
      'Monárquica',
      'Representativa',
      'Participativa',
      'Militar'
    ],
    answer: 2   // C
  },
  {
    id: 13,
    text: 'La justicia social busca que:',
    options: [
      'Las personas con más dinero tengan todavía más privilegios que las demás.',
      'Todas las personas tengan salud, educación y vivienda, y haya menos desigualdad.',
      'Solo quienes viven en las ciudades grandes tengan servicios de salud y escuela.',
      'Cada quien se las arregle como pueda, sin ayuda del gobierno ni de nadie.'
    ],
    answer: 1   // B
  },
  {
    id: 14,
    text: 'Una política pública es:',
    options: [
      'Una pelea entre partidos políticos durante las campañas para ganar votos.',
      'Una regla que pone cada familia en su casa para organizar las tareas del hogar.',
      'Una noticia sobre el gobierno que se transmite en la televisión o en internet.',
      'Un programa del gobierno para resolver un problema social, como las becas.'
    ],
    answer: 3   // D
  },
  {
    id: 15,
    text: 'La democracia permite a la ciudadanía:',
    options: [
      'Participar en las decisiones del país y exigir sus derechos.',
      'Hacer lo que quiera sin respetar las leyes ni a las demás personas.',
      'Dejar de pagar impuestos cuando no está de acuerdo con el gobierno.',
      'Elegir a un presidente que se quede en el cargo toda la vida.'
    ],
    answer: 0   // A
  },
  {
    id: 16,
    text: 'El tequio (trabajo gratuito que hacen todos para su comunidad en pueblos indígenas) es un ejemplo de:',
    options: [
      'Ley federal (escrita por el Congreso de la Unión)',
      'Norma religiosa (marcada por una iglesia)',
      'Moda (algo que se hace un tiempo y luego se olvida)',
      'Normatividad consuetudinaria (usos y costumbres)'
    ],
    answer: 3   // D
  },
  {
    id: 17,
    text: 'Ver el contrato social con perspectiva intercultural significa:',
    options: [
      'Que solo la cultura de la mayoría ponga las reglas para todo el país.',
      'Que los pueblos indígenas dejen sus tradiciones para ser iguales a los demás.',
      'Que las reglas comunes respeten a todas las culturas y pueblos del país.',
      'Que cada pueblo haga sus propias leyes sin respetar la Constitución.'
    ],
    answer: 2   // C
  },
  {
    id: 18,
    text: 'Si necesitas sacar tu pasaporte para viajar a otro país, acudes a una institución del gobierno:',
    options: [
      'Federal',
      'Municipal',
      'Estatal',
      'Escolar'
    ],
    answer: 0   // A
  },
  {
    id: 19,
    text: 'Poner rampas y elevadores para personas en silla de ruedas es un ejemplo de:',
    options: [
      'Discriminación',
      'Inclusión',
      'Edadismo',
      'Exclusión'
    ],
    answer: 1   // B
  },
  {
    id: 20,
    text: '¿Cuál de estos casos es un ejemplo de exclusión social?',
    options: [
      'Una escuela da becas a los estudiantes que más lo necesitan para que no dejen de estudiar.',
      'A una persona no la atienden en una oficina de gobierno por hablar solo su lengua indígena.',
      'Un hospital público atiende a todas las personas por igual, sin importar de dónde vienen.',
      'Un municipio construye un centro de salud en una comunidad que está muy lejos de la ciudad.'
    ],
    answer: 1   // B
  }
];

const LETTERS = ['A', 'B', 'C', 'D'];

function doGet(e) {
  // ?api=exam → devuelve el examen (sin respuestas) en JSON para la página index.html
  // que está publicada en Vercel / GitHub Pages
  if (e && e.parameter && e.parameter.api === 'exam') {
    return json_(getExam());
  }
  // La página está dentro de este mismo archivo (HTML_PAGE, al final): no se necesita un archivo HTML aparte
  const t = HtmlService.createTemplate(HTML_PAGE);
  // El examen (sin respuestas) va incrustado en la página: no depende de google.script.run para cargar
  t.examData = JSON.stringify(getExam()).replace(/</g, '\\u003c');
  // ?prueba=1 en la URL: el docente puede probar varias veces desde el mismo dispositivo
  // (el bloqueo por nombre en la hoja sigue activo)
  t.testMode = !!(e && e.parameter && e.parameter.prueba === '1');
  return t.evaluate()
    .setTitle(CONFIG.TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Recibe el envío de la página index.html (Vercel / GitHub Pages), califica y responde en JSON. */
function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    return json_(submitExam(payload));
  } catch (err) {
    return json_({ ok: false, msg: 'No se pudo registrar el examen. Intenta de nuevo. (' + err.message + ')' });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Envía el examen al navegador SIN respuestas, con preguntas y opciones en orden aleatorio. */
function getExam() {
  if (!CONFIG.EXAM_OPEN) {
    return { open: false, title: CONFIG.TITLE, subtitle: CONFIG.SUBTITLE };
  }
  // Reparto equilibrado: la respuesta correcta cae el mismo número de veces en a), b), c) y d)
  // para cada alumno (con 20 preguntas, 5 en cada letra), en un orden distinto cada vez.
  const slots = shuffle_(QUESTIONS.map(function (q, k) { return k % LETTERS.length; }));
  const questions = shuffle_(QUESTIONS).map(function (q, k) {
    const opts = q.options.map(function (t, i) { return { i: i, t: t }; });
    const correct = opts[q.answer];
    const others = shuffle_(opts.filter(function (o) { return o.i !== q.answer; }));
    others.splice(slots[k], 0, correct);
    return { id: q.id, text: q.text, options: others };
  });
  return { open: true, title: CONFIG.TITLE, subtitle: CONFIG.SUBTITLE, questions: questions };
}

/** Recibe las respuestas, califica en el servidor y guarda el resultado. */
function submitExam(payload) {
  if (!CONFIG.EXAM_OPEN) {
    return { ok: false, msg: 'El examen ya está cerrado.' };
  }
  const nombre = String((payload && payload.nombre) || '').trim().replace(/\s+/g, ' ');
  const answers = (payload && payload.answers) || {};
  if (nombre.length < 5) {
    return { ok: false, msg: 'Escribe tu nombre completo.' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = getSheet_();

    if (!CONFIG.ALLOW_RETAKE && sh.getLastRow() > 1) {
      const key = normalize_(nombre);
      const rows = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues();
      const exists = rows.some(function (r) {
        return normalize_(r[0]) === key;
      });
      if (exists) {
        return { ok: false, msg: 'Ya existe un examen registrado con ese nombre. Si es un error, avisa a tu docente.' };
      }
    }

    let aciertos = 0;
    const detalle = [];
    const marcadas = [];
    QUESTIONS.forEach(function (q) {
      const raw = answers[q.id];
      const chosen = (raw === undefined || raw === null || raw === '') ? -1 : Number(raw);
      const correct = chosen === q.answer;
      if (correct) aciertos++;
      detalle.push({ id: q.id, correct: correct });
      marcadas.push(chosen >= 0 && chosen < LETTERS.length ? LETTERS[chosen] + (correct ? ' ✓' : ' ✗') : 'Sin respuesta');
    });

    const total = QUESTIONS.length;
    const calificacion = Math.round((aciertos / total) * 100) / 10;  // escala 0–10, un decimal
    const puntos = Math.round(calificacion * CONFIG.WEIGHT * 100) / 100;  // aporte al parcial (30% → 0–3 puntos)
    const inicio = Number(payload.startedAt) || 0;
    const minutos = inicio ? Math.round((Date.now() - inicio) / 60000) : '';
    const salidas = Number(payload.tabSwitches) || 0;

    sh.appendRow([new Date(), nombre, aciertos, calificacion, puntos, minutos, salidas].concat(marcadas));

    return {
      ok: true,
      aciertos: aciertos,
      total: total,
      calificacion: calificacion,
      puntos: puntos,
      peso: Math.round(CONFIG.WEIGHT * 100),
      maxPuntos: Math.round(CONFIG.WEIGHT * 10 * 100) / 100,
      detalle: CONFIG.SHOW_REVIEW ? detalle : null
    };
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sh) sh = ss.insertSheet(CONFIG.SHEET_NAME);
  if (sh.getLastRow() === 0) {
    const header = ['Fecha y hora', 'Nombre', 'Aciertos', 'Calificación (0–10)', 'Puntos ' + Math.round(CONFIG.WEIGHT * 100) + '% (0–' + (CONFIG.WEIGHT * 10) + ')', 'Minutos', 'Salidas de pestaña']
      .concat(QUESTIONS.map(function (q) { return 'P' + q.id + ' (clave ' + LETTERS[q.answer] + ')'; }));
    sh.appendRow(header);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#9b1c1c').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function normalize_(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
}

function shuffle_(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// ───────────────────────── Página del examen ─────────────────────────
const HTML_PAGE = `<!DOCTYPE html>
<html lang="es">
<head>
  <base target="_top">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    :root {
      --guinda: #9b1c1c;
      --guinda-dark: #7a1515;
      --ink: #1f1f1f;
      --muted: #5f5f5f;
      --line: #e3ddd8;
      --bg: #f6f3f0;
      --card: #ffffff;
      --ok: #1e7a3c;
      --bad: #b42318;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      font-size: 16px;
      line-height: 1.5;
    }
    header {
      background: var(--guinda);
      color: #fff;
      padding: 20px 16px;
    }
    header .wrap { max-width: 760px; margin: 0 auto; }
    header h1 { margin: 0; font-size: 1.3rem; line-height: 1.3; }
    header p { margin: 4px 0 0; opacity: .85; font-size: .95rem; }
    main { max-width: 760px; margin: 0 auto; padding: 20px 16px 48px; }
    .card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 16px;
    }
    label.field { display: block; font-weight: 600; margin-bottom: 14px; }
    label.field input {
      display: block;
      width: 100%;
      margin-top: 6px;
      padding: 10px 12px;
      font-size: 1rem;
      border: 1px solid #cfc7c0;
      border-radius: 8px;
    }
    label.field input:focus { outline: 2px solid var(--guinda); border-color: var(--guinda); }
    ul.rules { margin: 0 0 18px; padding-left: 20px; color: var(--muted); }
    button {
      background: var(--guinda);
      color: #fff;
      border: 0;
      border-radius: 8px;
      padding: 12px 20px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
    }
    button:hover { background: var(--guinda-dark); }
    button:disabled { background: #b9a9a9; cursor: not-allowed; }
    .q-num { color: var(--guinda); font-weight: 700; font-size: .9rem; }
    .q-text { font-weight: 600; margin: 4px 0 12px; }
    .opt {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      padding: 10px 12px;
      border: 1px solid var(--line);
      border-radius: 8px;
      margin-bottom: 8px;
      cursor: pointer;
    }
    .opt:hover { border-color: #c9b3b3; }
    .opt input { margin-top: 4px; accent-color: var(--guinda); }
    .opt.selected { border-color: var(--guinda); background: #fbf2f2; }
    .q.missing { border-color: var(--bad); }
    .progress {
      position: sticky;
      top: 0;
      background: var(--bg);
      padding: 10px 0;
      font-size: .9rem;
      color: var(--muted);
      z-index: 2;
    }
    .bar { height: 6px; background: var(--line); border-radius: 3px; margin-top: 6px; overflow: hidden; }
    .bar span { display: block; height: 100%; width: 0; background: var(--guinda); transition: width .2s; }
    .msg { padding: 12px 14px; border-radius: 8px; margin-bottom: 16px; }
    .msg.error { background: #fdecea; color: var(--bad); }
    .score { text-align: center; }
    .score .big { font-size: 3rem; font-weight: 800; color: var(--guinda); line-height: 1.1; }
    .review { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 8px; margin-top: 16px; }
    .review div { padding: 8px; border-radius: 8px; font-weight: 600; text-align: center; }
    .review .ok { background: #e7f4ec; color: var(--ok); }
    .review .bad { background: #fdecea; color: var(--bad); }
    .hidden { display: none; }
    .loading { text-align: center; color: var(--muted); padding: 40px 0; }
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <h1 id="title">Examen</h1>
      <p id="subtitle">CBTis No. 179</p>
    </div>
  </header>

  <main>
    <div id="loading" class="loading">Cargando examen…</div>
    <div id="error" class="msg error hidden"></div>

    <!-- Paso 1: datos del alumno -->
    <section id="start" class="card hidden">
      <label class="field">Nombre completo (apellidos y nombre)
        <input id="nombre" type="text" autocomplete="name" placeholder="Ej. Hernández López María Fernanda">
      </label>
      <ul class="rules">
        <li>Son 20 preguntas de opción múltiple. Solo una respuesta es correcta.</li>
        <li>El examen vale el 30% de tu calificación del parcial.</li>
        <li>Tienes un solo intento. Al enviar ya no podrás cambiar tus respuestas.</li>
        <li>Se registra si sales de esta pestaña durante el examen.</li>
      </ul>
      <button id="btnStart">Comenzar examen</button>
    </section>

    <!-- Paso 2: preguntas -->
    <section id="exam" class="hidden">
      <div class="progress">
        <span id="progressText">0 de 20 contestadas</span>
        <div class="bar"><span id="progressBar"></span></div>
      </div>
      <div id="questions"></div>
      <button id="btnSubmit">Enviar examen</button>
    </section>

    <!-- Paso 3: resultado -->
    <section id="result" class="card score hidden">
      <p id="resName"></p>
      <div class="big" id="resGrade"></div>
      <p id="resHits"></p>
      <p id="resWeight" style="font-weight:600"></p>
      <div id="review" class="review"></div>
      <p style="color:var(--muted);font-size:.9rem;margin-top:16px">Tu resultado ya quedó registrado. Puedes cerrar esta página.</p>
    </section>
  </main>

  <script>
    var EXAM_DATA = <?!= examData ?>;
    var TEST_MODE = <?!= testMode ? 'true' : 'false' ?>;
    var exam = null;
    var answers = {};
    var startedAt = 0;
    var tabSwitches = 0;
    var DONE_KEY = 'cs1_parcial3_enviado';

    function $(id) { return document.getElementById(id); }
    function show(id) { $(id).classList.remove('hidden'); }
    function hide(id) { $(id).classList.add('hidden'); }
    function showError(text) { var e = $('error'); e.textContent = text; show('error'); window.scrollTo(0, 0); }
    function clearError() { hide('error'); }

    function alreadySent() {
      if (TEST_MODE) return false;
      try { return localStorage.getItem(DONE_KEY) === '1'; } catch (e) { return false; }
    }
    function markSent() {
      if (TEST_MODE) return;
      try { localStorage.setItem(DONE_KEY, '1'); } catch (e) {}
    }

    // Cualquier error de la página se muestra en pantalla en lugar de quedarse en "Cargando"
    window.onerror = function (msg) {
      hide('loading');
      showError('Error en la página: ' + msg);
    };

    function init() {
      var data = EXAM_DATA;
      hide('loading');
      $('title').textContent = data.title;
      $('subtitle').textContent = data.subtitle;
      if (!data.open) { showError('El examen está cerrado.'); return; }
      if (alreadySent()) { showError('Este dispositivo ya envió un examen. Si es un error, avisa a tu docente.'); return; }
      exam = data;
      show('start');
    }

    function renderQuestions() {
      var cont = $('questions');
      cont.innerHTML = '';
      exam.questions.forEach(function (q, idx) {
        var card = document.createElement('div');
        card.className = 'card q';
        card.id = 'q-' + q.id;

        var num = document.createElement('div');
        num.className = 'q-num';
        num.textContent = 'Pregunta ' + (idx + 1) + ' de ' + exam.questions.length;
        card.appendChild(num);

        var txt = document.createElement('div');
        txt.className = 'q-text';
        txt.textContent = q.text;
        card.appendChild(txt);

        q.options.forEach(function (o, j) {
          var lab = document.createElement('label');
          lab.className = 'opt';
          var inp = document.createElement('input');
          inp.type = 'radio';
          inp.name = 'q' + q.id;
          inp.value = o.i;
          inp.addEventListener('change', function () {
            answers[q.id] = o.i;
            card.classList.remove('missing');
            Array.prototype.forEach.call(card.querySelectorAll('.opt'), function (el) { el.classList.remove('selected'); });
            lab.classList.add('selected');
            updateProgress();
          });
          var span = document.createElement('span');
          span.textContent = String.fromCharCode(97 + j) + ') ' + o.t;
          lab.appendChild(inp);
          lab.appendChild(span);
          card.appendChild(lab);
        });
        cont.appendChild(card);
      });
      updateProgress();
    }

    function updateProgress() {
      var total = exam.questions.length;
      var done = Object.keys(answers).length;
      $('progressText').textContent = done + ' de ' + total + ' contestadas';
      $('progressBar').style.width = (done / total * 100) + '%';
    }

    $('btnStart').addEventListener('click', function () {
      clearError();
      var nombre = $('nombre').value.trim();
      if (nombre.split(/\\s+/).length < 2 || nombre.length < 5) { showError('Escribe tu nombre completo.'); return; }
      $('nombre').disabled = true;
      hide('start');
      renderQuestions();
      show('exam');
      startedAt = Date.now();
      window.scrollTo(0, 0);
    });

    document.addEventListener('visibilitychange', function () {
      if (startedAt && document.hidden && !$('exam').classList.contains('hidden')) tabSwitches++;
    });

    $('btnSubmit').addEventListener('click', function () {
      clearError();
      var missing = exam.questions.filter(function (q) { return answers[q.id] === undefined; });
      if (missing.length) {
        missing.forEach(function (q) { $('q-' + q.id).classList.add('missing'); });
        showError('Te faltan ' + missing.length + ' pregunta(s) por contestar. Están marcadas en rojo.');
        $('q-' + missing[0].id).scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (!confirmSend()) return;
      var btn = $('btnSubmit');
      btn.disabled = true;
      btn.textContent = 'Enviando…';
      var sendTimer = setTimeout(function () {
        if (btn.disabled) {
          btn.disabled = false;
          btn.textContent = 'Enviar examen';
          showError('El envío está tardando demasiado. Revisa tu conexión y vuelve a presionar "Enviar examen". Si estás con varias cuentas de Google abiertas, usa una ventana de incógnito.');
        }
      }, 25000);
      google.script.run
        .withSuccessHandler(function (res) {
          clearTimeout(sendTimer);
          if (!res.ok) {
            btn.disabled = false;
            btn.textContent = 'Enviar examen';
            showError(res.msg);
            return;
          }
          markSent();
          showResult(res);
        })
        .withFailureHandler(function (err) {
          clearTimeout(sendTimer);
          btn.disabled = false;
          btn.textContent = 'Enviar examen';
          showError('No se pudo enviar. Revisa tu conexión e intenta de nuevo. (' + err.message + ')');
        })
        .submitExam({
          nombre: $('nombre').value,
          answers: answers,
          startedAt: startedAt,
          tabSwitches: tabSwitches
        });
    });

    // Confirmación en la misma página (sin cuadros de diálogo del navegador)
    var confirmArmed = false;
    function confirmSend() {
      var btn = $('btnSubmit');
      if (confirmArmed) return true;
      confirmArmed = true;
      btn.textContent = 'Confirmar envío (ya no podrás cambiar respuestas)';
      setTimeout(function () {
        if (confirmArmed && !btn.disabled) { confirmArmed = false; btn.textContent = 'Enviar examen'; }
      }, 6000);
      return false;
    }

    function showResult(res) {
      hide('exam');
      $('resName').textContent = $('nombre').value.trim();
      $('resGrade').textContent = res.calificacion.toFixed(1);
      $('resHits').textContent = res.aciertos + ' de ' + res.total + ' aciertos';
      $('resWeight').textContent = 'Equivale a ' + res.puntos.toFixed(2) + ' de ' + res.maxPuntos.toFixed(1) + ' puntos (el examen vale ' + res.peso + '% del parcial)';
      var rv = $('review');
      rv.innerHTML = '';
      if (res.detalle) {
        // Se muestra en el orden en que el alumno vio las preguntas
        var order = exam.questions.map(function (q) { return q.id; });
        order.forEach(function (id, idx) {
          var d = res.detalle.filter(function (x) { return x.id === id; })[0];
          var el = document.createElement('div');
          el.className = d && d.correct ? 'ok' : 'bad';
          el.textContent = 'Pregunta ' + (idx + 1) + (d && d.correct ? ' ✓' : ' ✗');
          rv.appendChild(el);
        });
      }
      show('result');
      window.scrollTo(0, 0);
    }

    init();
  </script>
</body>
</html>
`;
