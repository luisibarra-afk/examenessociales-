/**
 * Examen Segundo Parcial — Ciencias Sociales I (CBTis 179)
 * Examen autocalificable: la calificación se calcula en el servidor
 * (las respuestas correctas nunca se envían al navegador del alumno)
 * y cada intento se guarda en la hoja "Resultados".
 */

const CONFIG = {
  TITLE: 'Examen Segundo Parcial — Ciencias Sociales I',
  SUBTITLE: 'Primer semestre · Mecatrónica · Turno vespertino',
  SHEET_NAME: 'Resultados',
  EXAM_OPEN: true,        // false = el examen deja de aceptar respuestas
  ALLOW_RETAKE: false,    // false = un solo intento por nombre
  SHOW_REVIEW: true       // true = al terminar, el alumno ve qué preguntas acertó (no ve la respuesta correcta)
};

// answer = índice de la opción correcta (0 = a, 1 = b, 2 = c, 3 = d)
const QUESTIONS = [
  {
    id: 1,
    text: 'Según Émile Durkheim, las normas sociales:',
    options: [
      'Las inventa cada persona según lo que quiere.',
      'Existen antes que nosotros, las aprendemos y nos presionan desde afuera a cumplirlas.',
      'Solo existen si están escritas en una ley.',
      'Solo las siguen las personas adultas.'
    ],
    answer: 1
  },
  {
    id: 2,
    text: 'Si un compañero no saluda al llegar al salón y el grupo lo critica, se trata del incumplimiento de una norma:',
    options: ['Jurídica', 'Religiosa', 'Social o de trato', 'Constitucional'],
    answer: 2
  },
  {
    id: 3,
    text: 'En una comunidad indígena de Hidalgo eligen a su delegado en asamblea, como se ha hecho por generaciones. Esto es un ejemplo de:',
    options: [
      'Normatividad consuetudinaria (usos y costumbres)',
      'Una ley federal',
      'Una norma moral',
      'Una regla del reglamento escolar'
    ],
    answer: 0
  },
  {
    id: 4,
    text: 'La idea central de "El contrato social" de Rousseau es que:',
    options: [
      'El rey recibe su poder directamente de Dios.',
      'Las personas acuerdan vivir bajo reglas comunes que expresan la voluntad general.',
      'El más fuerte debe gobernar a los demás.',
      'No se necesitan reglas para vivir en sociedad.'
    ],
    answer: 1
  },
  {
    id: 5,
    text: 'Revisar el contrato social con perspectiva de género significa preguntarse:',
    options: [
      'Cuántos hombres firmaron la Constitución.',
      'Si las mujeres fueron incluidas en igualdad cuando se definieron los derechos y las reglas de la sociedad.',
      'Qué ropa deben usar hombres y mujeres.',
      'Por qué las mujeres no deben participar en política.'
    ],
    answer: 1
  },
  {
    id: 6,
    text: '¿Qué nivel de gobierno se encarga de la recolección de basura, el alumbrado público y el agua potable en tu colonia?',
    options: ['Federal', 'Estatal', 'Municipal', 'Internacional'],
    answer: 2
  },
  {
    id: 7,
    text: 'Una acción afirmativa es:',
    options: [
      'Un castigo para quien discrimina.',
      'Una medida temporal para corregir una desigualdad y dar oportunidades a un grupo en desventaja.',
      'Un privilegio permanente para un grupo.',
      'Una ley que prohíbe votar a ciertos grupos.'
    ],
    answer: 1
  },
  {
    id: 8,
    text: 'Cuando a un joven no lo toman en serio en una reunión solo "por ser chavo", se trata de:',
    options: ['Racismo', 'Edadismo', 'Clasismo', 'Acción afirmativa'],
    answer: 1
  },
  {
    id: 9,
    text: '¿Cuál de las siguientes es una norma social NO escrita?',
    options: [
      'Pagar impuestos.',
      'Saludar a los mayores al llegar a una casa.',
      'Respetar el semáforo en rojo.',
      'Tener 18 años para votar.'
    ],
    answer: 1
  },
  {
    id: 10,
    text: 'Una comunidad rural que no tiene escuela cercana ni centro de salud es un ejemplo de:',
    options: [
      'Edadismo',
      'Acceso diferenciado a los derechos (exclusión social)',
      'Normatividad consuetudinaria',
      'Acción afirmativa'
    ],
    answer: 1
  }
];

const LETTERS = ['A', 'B', 'C', 'D'];

function doGet() {
  let t;
  try {
    t = HtmlService.createTemplateFromFile('Index');
  } catch (e) {
    t = HtmlService.createTemplateFromFile('index');  // acepta el archivo con minúscula
  }
  // El examen (sin respuestas) va incrustado en la página: no depende de google.script.run para cargar
  t.examData = JSON.stringify(getExam()).replace(/</g, '\\u003c');
  return t.evaluate()
    .setTitle(CONFIG.TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Envía el examen al navegador SIN respuestas, con preguntas y opciones en orden aleatorio. */
function getExam() {
  if (!CONFIG.EXAM_OPEN) {
    return { open: false, title: CONFIG.TITLE, subtitle: CONFIG.SUBTITLE };
  }
  const questions = shuffle_(QUESTIONS.map(function (q) {
    return {
      id: q.id,
      text: q.text,
      options: shuffle_(q.options.map(function (t, i) { return { i: i, t: t }; }))
    };
  }));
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
    const inicio = Number(payload.startedAt) || 0;
    const minutos = inicio ? Math.round((Date.now() - inicio) / 60000) : '';
    const salidas = Number(payload.tabSwitches) || 0;

    sh.appendRow([new Date(), nombre, aciertos, calificacion, minutos, salidas].concat(marcadas));

    return {
      ok: true,
      aciertos: aciertos,
      total: total,
      calificacion: calificacion,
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
    const header = ['Fecha y hora', 'Nombre', 'Aciertos', 'Calificación', 'Minutos', 'Salidas de pestaña']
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
