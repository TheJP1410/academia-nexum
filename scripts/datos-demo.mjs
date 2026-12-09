/**
 * Datos DEMO de la intranet para el emulador (R6). Todo es ficticio: enlaces de YouTube, Drive y Meet
 * inexistentes, preguntas de ejemplo y notas inventadas. Las fechas se calculan desde "ahora" para que
 * siempre haya un simulacro abierto, uno con resultados y una clase en vivo próxima.
 */
export const CICLO_DEMO = 'verano-2027';
const CURSOS = ['algebra', 'aritmetica', 'geometria', 'trigonometria'];
const NOMBRES = {
  algebra: 'Álgebra',
  aritmetica: 'Aritmética',
  geometria: 'Geometría',
  trigonometria: 'Trigonometría',
};
const DIA = 86_400_000;

/** Convierte un valor JS al formato REST de Firestore (Date → timestamp). */
export function aValor(v) {
  if (v === null) return { nullValue: null };
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(aValor) } };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  return { mapValue: { fields: aCampos(v) } };
}

export function aCampos(obj) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, aValor(v)]));
}

const PREGUNTAS = [
  [
    'algebra',
    'Productos notables',
    'basica',
    'Si $a + b = 5$ y $ab = 6$, calcula $a^2 + b^2$.',
    ['11', '12', '13', '25', '19'],
    2,
    '$a^2 + b^2 = (a+b)^2 - 2ab = 25 - 12 = 13$.',
  ],
  [
    'algebra',
    'Ecuaciones',
    'intermedia',
    'Resuelve $2x - 3 = 7$.',
    ['2', '5', '4', '-5', '10'],
    1,
    '$2x = 10 \\Rightarrow x = 5$.',
  ],
  [
    'aritmetica',
    'MCD y MCM',
    'basica',
    'Calcula el MCM de $12$ y $18$.',
    ['6', '24', '36', '72', '216'],
    2,
    '$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$; MCM $= 2^2 \\cdot 3^2 = 36$.',
  ],
  [
    'aritmetica',
    'Porcentajes',
    'intermedia',
    '¿Cuánto es el $20\\%$ del $30\\%$ de $500$?',
    ['30', '15', '50', '60', '25'],
    0,
    '$0{,}2 \\cdot 0{,}3 \\cdot 500 = 30$.',
  ],
  [
    'geometria',
    'Triángulos',
    'basica',
    'En un triángulo rectángulo los catetos miden $3$ y $4$. Calcula la hipotenusa.',
    ['5', '6', '7', '$\\sqrt{7}$', '12'],
    0,
    '$c = \\sqrt{3^2 + 4^2} = 5$.',
  ],
  [
    'geometria',
    'Áreas',
    'avanzada',
    'Calcula el área de un círculo de radio $3$.',
    ['$3\\pi$', '$6\\pi$', '$9\\pi$', '$12\\pi$', '$18\\pi$'],
    2,
    '$A = \\pi r^2 = 9\\pi$.',
  ],
  [
    'trigonometria',
    'Identidades',
    'basica',
    'Simplifica $\\sin^2\\theta + \\cos^2\\theta$.',
    ['0', '1', '2', '$\\tan\\theta$', '$\\sec\\theta$'],
    1,
    'Identidad pitagórica: vale $1$.',
  ],
  [
    'trigonometria',
    'Ángulos notables',
    'intermedia',
    'Calcula $\\sin 30^\\circ + \\cos 60^\\circ$.',
    ['$\\frac{1}{2}$', '1', '$\\sqrt{3}$', '2', '0'],
    1,
    '$\\frac{1}{2} + \\frac{1}{2} = 1$.',
  ],
];

/** Documentos por ruta ("coleccion/id" → datos). */
export function datosDemo(ahora = new Date(), alumnos = ['demo-alumno-1', 'demo-alumno-2', 'demo-alumno-3']) {
  const t = ahora.getTime();
  const fecha = (dias, hora = 8) => {
    const d = new Date(t + dias * DIA);
    d.setUTCHours(hora + 5, 0, 0, 0); // hora de Lima
    return d;
  };
  const docs = {};
  const poner = (ruta, datos) => (docs[ruta] = datos);

  poner('configuracion/general', {
    cicloActivoId: CICLO_DEMO,
    instruccionesPago: 'Demo: transfiere o paga con Yape o Plin y envía la foto del voucher por WhatsApp.',
  });
  poner('configuracion/privada', {
    cuentas: [
      { etiqueta: 'Cuenta demo (no real)', valor: '000-0000000-0-00' },
      { etiqueta: 'Yape demo (no real)', valor: '900 000 000' },
    ],
  });
  poner(`ciclos/${CICLO_DEMO}`, { nombre: 'Ciclo demo', fechaInicio: fecha(-14), fechaFin: fecha(35), activo: true });

  CURSOS.forEach((c, i) => {
    for (let semana = 1; semana <= 2; semana++) {
      poner(`clases/${c}-s${semana}`, {
        cicloId: CICLO_DEMO,
        cursoSlug: c,
        semana,
        titulo: `${NOMBRES[c]} demo: semana ${semana}`,
        fecha: fecha(-14 + (semana - 1) * 7 + i),
        youtubeId: `demo${c.slice(0, 3)}00${semana}`.padEnd(11, '0').slice(0, 11),
        duracion: '1 h 30 min',
      });
      poner(`materiales/${c}-s${semana}`, {
        cicloId: CICLO_DEMO,
        cursoSlug: c,
        semana,
        tipo: semana === 1 ? 'separata' : 'solucionario',
        titulo: `${semana === 1 ? 'Separata' : 'Solucionario'} demo de ${NOMBRES[c]}`,
        driveUrl: `https://drive.google.com/file/d/demo-${c}-${semana}/view`,
      });
    }
    poner(`clasesEnVivo/${c}`, {
      cicloId: CICLO_DEMO,
      cursoSlug: c,
      turno: 'manana',
      fechaHora: fecha(1 + i, 8 + i),
      enlace: 'https://meet.google.com/demo-demo-dem',
      titulo: `${NOMBRES[c]} en vivo (demo)`,
    });
  });

  PREGUNTAS.forEach(([cursoSlug, tema, dificultad, enunciado, alternativas, respuesta, solucion], i) =>
    poner(`bancoPreguntas/p${i + 1}`, { cursoSlug, tema, dificultad, enunciado, alternativas, respuesta, solucion }),
  );

  const preguntasSim = PREGUNTAS.map(([cursoSlug, , , enunciado, alternativas]) => ({
    enunciado,
    alternativas,
    cursoSlug,
  }));
  const claves = { respuestas: PREGUNTAS.map((p) => p[5]), soluciones: PREGUNTAS.map((p) => p[6]) };
  poner('simulacros/sim-1', {
    cicloId: CICLO_DEMO,
    titulo: 'Simulacro demo 1',
    fecha: fecha(-7),
    disponibleDesde: fecha(-7),
    disponibleHasta: fecha(-6, 20),
    duracionMin: 30,
    publicado: true,
    resultadosPublicados: true,
    preguntas: preguntasSim,
  });
  poner('simulacros/sim-2', {
    cicloId: CICLO_DEMO,
    titulo: 'Simulacro demo 2',
    fecha: new Date(t - DIA),
    disponibleDesde: new Date(t - DIA),
    disponibleHasta: new Date(t + 2 * DIA),
    duracionMin: 30,
    publicado: true,
    resultadosPublicados: false,
    preguntas: preguntasSim,
  });
  poner('simulacros/sim-3', {
    cicloId: CICLO_DEMO,
    titulo: 'Simulacro demo 3 (borrador)',
    fecha: fecha(7),
    disponibleDesde: fecha(7),
    disponibleHasta: fecha(8),
    duracionMin: 30,
    publicado: false,
    resultadosPublicados: false,
    preguntas: preguntasSim,
  });
  for (const id of ['sim-1', 'sim-2', 'sim-3']) poner(`simulacrosClaves/${id}`, claves);
  poner('solucionarios/sim-1', { ...claves, publicadoEn: fecha(-5) });

  const ranking = [];
  alumnos.forEach((uid, n) => {
    const respuestas = claves.respuestas.map((r, i) => ((i + n) % 3 === 0 ? (r + 1) % 5 : r));
    const aciertos = respuestas.filter((r, i) => r === claves.respuestas[i]).length;
    const puntaje = Math.round((aciertos / respuestas.length) * 20 * 10) / 10;
    poner(`intentos/sim-1_${uid}`, {
      simulacroId: 'sim-1',
      alumnoId: uid,
      respuestas,
      iniciadoEn: fecha(-7, 9),
      enviadoEn: fecha(-7, 10),
      corregido: true,
      puntaje,
      puesto: n + 1,
      aciertosPorCurso: Object.fromEntries(
        CURSOS.map((c) => [
          c,
          preguntasSim.filter((p, i) => p.cursoSlug === c && respuestas[i] === claves.respuestas[i]).length,
        ]),
      ),
    });
    CURSOS.forEach((c, i) => {
      poner(`notas/${uid}-${c}-p1`, {
        alumnoId: uid,
        cicloId: CICLO_DEMO,
        cursoSlug: c,
        evaluacion: 'Práctica 1',
        nota: 18 - n * 2 - (i % 2),
        fecha: fecha(-10),
      });
      poner(`notas/${uid}-${c}-s1`, {
        alumnoId: uid,
        cicloId: CICLO_DEMO,
        cursoSlug: c,
        evaluacion: 'Simulacro 1',
        nota: puntaje,
        fecha: fecha(-7),
        simulacroId: 'sim-1',
      });
    });
    for (let d = -14; d < 0; d++) {
      const dia = fecha(d);
      if (dia.getUTCDay() === 0) continue; // sin clases los domingos (demo)
      const estado = (d + n) % 9 === 0 ? 'falta' : (d + n) % 5 === 0 ? 'tardanza' : 'presente';
      poner(`asistencias/${uid}${d}`, { alumnoId: uid, cicloId: CICLO_DEMO, fecha: dia, estado });
    }
    poner(`pagos/${uid}-m1`, {
      alumnoId: uid,
      cicloId: CICLO_DEMO,
      concepto: 'Mensualidad del primer mes',
      monto: 200,
      vence: fecha(-14),
      estado: 'pagado',
      medio: 'Yape',
      validadoEn: fecha(-14),
    });
    poner(`pagos/${uid}-m2`, {
      alumnoId: uid,
      cicloId: CICLO_DEMO,
      concepto: 'Mensualidad del segundo mes',
      monto: 300,
      vence: fecha(n === 1 ? -1 : 14),
      estado: 'pendiente',
    });
    const promedio = Math.round(((18 - n * 2 - 0.5 + puntaje) / 2) * 10) / 10;
    ranking.push({ alumnoId: uid, nombreCorto: `Alumno ${['U', 'D', 'T'][n] ?? 'X'}.`, promedio });
  });
  ranking.sort((a, b) => b.promedio - a.promedio).forEach((r, i) => (r.puesto = i + 1));
  poner(`ranking/${CICLO_DEMO}`, { actualizadoEn: fecha(-5), lista: ranking });

  poner('comunicados/c1', {
    titulo: 'Bienvenida al ciclo (demo)',
    contenido: 'Este es un comunicado de ejemplo.\nRevisa el material de la semana 1.',
    destinatarios: 'todos',
    publicadoEn: fecha(-14),
    visibleDesde: fecha(-14),
  });
  poner('comunicados/c2', {
    titulo: 'Simulacro demo 2 disponible',
    contenido: 'El simulacro demo 2 está abierto hasta pasado mañana.',
    destinatarios: 'todos',
    publicadoEn: new Date(t - DIA),
    visibleDesde: new Date(t - DIA),
  });
  poner('comunicados/c3', {
    titulo: 'Comunicado programado (no debe verse)',
    contenido: 'Aún no es visible.',
    destinatarios: 'todos',
    publicadoEn: fecha(3),
    visibleDesde: fecha(3),
  });
  return docs;
}

/** Ficha alumnos/{uid} demo (sin datos reales). */
export function fichaAlumno(u, n, creadoEn) {
  return {
    nombres: 'Alumno',
    apellidos: `Demo ${['Uno', 'Dos', 'Tres'][n] ?? n}`,
    dni: `0000000${n + 1}`,
    fechaNacimiento: new Date('2009-06-15T17:00:00Z'),
    colegio: 'Colegio Demo',
    grado: '5sec',
    universidadObjetivo: 'UNI',
    turno: 'manana',
    estado: u.activo ? 'activo' : 'retirado',
    uid: u.uid,
    cicloId: CICLO_DEMO,
    solicitudId: `demo-solicitud-${n + 1}`,
    creadoEn,
    apoderado: {
      nombre: 'Apoderado Demo',
      parentesco: 'Madre',
      dni: `1000000${n + 1}`,
      celular: `90000000${n + 1}`,
      correo: `apoderado${n + 1}@ejemplo.test`,
    },
  };
}
