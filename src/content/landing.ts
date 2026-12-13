import type { Dato } from './pendiente';
import { sitio } from './sitio';

/**
 * Textos de la landing.
 * Decisión T-18: solo se publican frases que salen de datos confirmados (C-02 a C-08, T-10).
 * Los textos de presentación (lema, misión, visión, beneficios, metodología, preguntas frecuentes) los redactó
 * Claude Code a pedido del usuario (Q-16, 2026-12-09) usando solo datos confirmados. Sin precios (C-08),
 * sin descuentos, testimonios ni promesas de ingreso (C-14).
 */

export const hero = {
  insignia: `Ciclo ${sitio.ciclo} · 100% virtual`,
  titulo: sitio.ciclo,
  /** C-04 y C-05 */
  bajada:
    'Álgebra, Aritmética, Geometría y Trigonometría para que llegues con una base sólida a tu ciclo preuniversitario.',
  /** Frase de marketing del hero (PT-01). */
  lema: 'En 8 semanas refuerzas las bases de matemáticas y llegas seguro a tu ciclo preuniversitario.' as Dato<string>,
};

/** T-10: UNALM y UNFV solo si el usuario lo confirma (Q-17). */
export const universidades: { sigla: string; nombre?: string }[] = [
  { sigla: 'UNI' },
  { sigla: 'UNMSM', nombre: 'San Marcos' },
  { sigla: 'UNALM', nombre: 'La Molina' },
  { sigla: 'UNFV', nombre: 'Villarreal' },
  { sigla: 'UNAC', nombre: 'Callao' },
  { sigla: 'PUCP' },
];

/** C-06 (ajustado el 2026-12-09): de 1.º a 5.º de secundaria, quienes ya terminaron el colegio y universitarios. */
export const perfiles: { titulo: string; icono: string }[] = [
  { titulo: 'Escolares de 1.º a 5.º de secundaria', icono: 'school' },
  { titulo: 'Si ya terminaste el colegio y buscas una base antes de la pre', icono: 'trending_up' },
  { titulo: 'Universitarios que quieren reforzar antes de sus ciclos', icono: 'construction' },
  { titulo: 'Alumnos con vacíos o que quieren adelantarse', icono: 'rocket_launch' },
];

export const nosotros: { mision: Dato<string>; vision: Dato<string>; porQue: { titulo: string; texto: string }[] } = {
  mision:
    'Dar a cada alumno una base sólida en Álgebra, Aritmética, Geometría y Trigonometría, con clases claras, práctica constante y seguimiento de su avance, para que llegue seguro a su ciclo preuniversitario.',
  vision:
    'Ser la academia virtual de matemáticas de confianza para los jóvenes del Perú que se preparan para postular a la universidad, sin importar desde dónde se conecten.',
  porQue: [
    {
      titulo: 'Docentes que vienen de la UNI',
      texto: 'Te enseñan estudiantes de Ingeniería de Software de la UNI que ya pasaron por el examen de admisión.',
    },
    {
      titulo: 'Un curso por día',
      texto: 'De lunes a jueves te concentras en la teoría de un solo curso. El viernes resuelves ejercicios de los 4.',
    },
    {
      titulo: 'Simulacro cada sábado',
      texto: 'Cada sábado mides tu avance, con solucionario y ranking para que sepas en qué mejorar.',
    },
    {
      titulo: 'Nunca te quedas atrás',
      texto: 'Si faltas, la clase queda grabada en tu intranet junto con las separatas y el banco de preguntas.',
    },
    {
      titulo: 'Desde tu casa',
      texto: 'Clases en vivo por Google Meet: te ahorras el tiempo y el pasaje, y puedes preguntar en la clase.',
    },
    {
      titulo: 'Tu avance a la vista',
      texto:
        'En la intranet ves tus notas, tu asistencia y tus resultados. Tu familia también puede revisarlos contigo.',
    },
  ],
};

/** Cómo se trabaja cada semana (PT-06), según el horario confirmado (Q-06). */
export const metodologia: { paso: string; titulo: string; texto: string }[] = [
  {
    paso: 'Lunes a jueves',
    titulo: 'Clase de teoría',
    texto:
      'Un curso por día, en vivo: teoría explicada paso a paso y ejemplos tipo examen de admisión, con espacio para tus preguntas.',
  },
  {
    paso: 'Viernes',
    titulo: 'Práctica dirigida',
    texto:
      '1 hora y 10 minutos por curso dedicados solo a resolver ejercicios: repasas la semana y aclaras dudas antes del simulacro.',
  },
  {
    paso: 'Sábado',
    titulo: 'Simulacro',
    texto:
      'Mides lo aprendido con tiempo real de examen. Recibes tu puntaje, el solucionario y tu puesto en el ranking.',
  },
  {
    paso: 'Toda la semana',
    titulo: 'Repaso a tu ritmo',
    texto:
      'Clases grabadas, separatas en PDF y un banco de preguntas con solución, siempre disponibles en tu intranet.',
  },
];

/** Q-06 (respondida el 2026-12-09): lunes a jueves teoría (un curso por día); viernes práctica (1 h 10 min por curso); sábados simulacro. */
export const horarios: {
  modalidad: string;
  turnos: string;
  cursosPorDia: Dato<{ dia: string; actividad: string }[]>;
  plataforma: string;
} = {
  modalidad: '100% virtual',
  turnos: 'De lunes a viernes, de 9:00 a. m. a 2:00 p. m., con receso de 11:20 a 11:40 a. m.',
  cursosPorDia: [
    { dia: 'Lunes', actividad: 'Álgebra (teoría)' },
    { dia: 'Martes', actividad: 'Aritmética (teoría)' },
    { dia: 'Miércoles', actividad: 'Geometría (teoría)' },
    { dia: 'Jueves', actividad: 'Trigonometría (teoría)' },
    { dia: 'Viernes', actividad: 'Práctica: 1 h 10 min de ejercicios de cada curso' },
    { dia: 'Sábado', actividad: 'Simulacro' },
  ],
  /** Q-01: el enlace de Meet se crea para cada clase. */
  plataforma: 'Google Meet. El enlace de cada clase se comparte en la intranet.',
};

export interface Docente {
  nombre: string;
  curso: string;
  formacion: string;
  /** Párrafos de presentación, en primera persona. */
  presentacion: string[];
  /** Lista opcional de razones para llevar clases con el docente. */
  porQue?: { titulo: string; puntos: { titulo: string; texto: string }[] };
  /** Frase final opcional. */
  cierre?: string;
}

/**
 * Q-08 (respondida el 2026-12-09): los 4 docentes autorizaron publicar nombre, curso y formación. Sin fotos.
 * Presentaciones (T-42, actualizada el 2026-12-13): Aldair, Jose Luis y Percy, texto entregado por el usuario.
 * La de Jean Paul la redactó Claude Code a pedido del usuario, tomando como guía las otras tres.
 */
export const docentes: Dato<Docente[]> = [
  {
    nombre: 'Jean Paul Beltran Mendoza',
    curso: 'Álgebra',
    formacion: 'Estudiante de Ingeniería de Software en la UNI',
    presentacion: [
      '¡Hola! Soy Jean Paul Beltran, estudiante de Ingeniería de Software en la Universidad Nacional de Ingeniería (UNI), y este verano seré tu profesor de Álgebra.',
      'Sé que el Álgebra puede parecer un montón de letras, exponentes y polinomios que no terminan nunca, pero en realidad es el idioma en el que está escrita casi toda la matemática: cuando lo dominas, Aritmética, Geometría y Trigonometría se vuelven mucho más fáciles.',
    ],
    porQue: {
      titulo: '¿Por qué estudiar conmigo?',
      puntos: [
        {
          titulo: 'Entender antes que memorizar',
          texto:
            'Vemos de dónde sale cada propiedad y cada fórmula, para que sepas usarla también en problemas que nunca has visto.',
        },
        {
          titulo: 'Paso a paso',
          texto: 'Empezamos desde lo básico y subimos de nivel hasta problemas con el estilo del examen de admisión.',
        },
        {
          titulo: 'Cero roche',
          texto:
            'Pregunta todo lo que necesites; si no queda claro, lo explicamos de otra forma las veces que haga falta.',
        },
      ],
    },
    cierre: '¡Matricúlate y hagamos que Álgebra sea el curso en el que más te luces!',
  },
  {
    nombre: 'Jose Luis Canchanya Ramos',
    curso: 'Aritmética',
    formacion: 'Estudiante de Ingeniería de Software en la UNI',
    presentacion: [
      '¡Hola! Soy José Luis, estudiante de Ingeniería de Software, fanático de la tecnología y apasionado por las matemáticas. Tengo experiencia como profesor particular y me encanta ayudar a otros a entender los números de forma sencilla.',
      'Sé que la Aritmética puede enredarte con tantas fracciones, porcentajes y problemas de planteo, pero con una buena explicación todo hace clic.',
    ],
    porQue: {
      titulo: '¿Por qué estudiar conmigo?',
      puntos: [
        {
          titulo: 'Lógica, no memoria',
          texto: 'Desarmamos cada problema paso a paso para que entiendas el porqué y aprendas los mejores atajos.',
        },
        {
          titulo: 'Cero roche',
          texto:
            'Pregunta todo lo que necesites; si no queda claro, lo explicamos de otra forma las veces que haga falta.',
        },
        {
          titulo: 'A tu nivel',
          texto: 'Te ayudo a salvar el curso en secundaria o a construir una base sólida para tu examen de admisión.',
        },
      ],
    },
    cierre: '¡Anímate a dar el siguiente paso y hagamos que Aritmética sea el curso en el que más te luces!',
  },
  {
    nombre: 'Aldair Samir Piñas Camarena',
    curso: 'Geometría',
    formacion: 'Estudiante de Ingeniería de Software en la UNI',
    presentacion: [
      '¡Hola! Soy Aldair Piñas Camarena, estudiante de Ingeniería de Software en la Universidad Nacional de Ingeniería (UNI), y este verano seré tu profesor de Geometría. Además de apasionarme las matemáticas y el mundo de la tecnología, soy un gran amante de la música, algo que me ha enseñado que detrás de cada estructura compleja siempre hay lógica, ritmo y creatividad.',
      'En mis clases vamos a romper con la idea de que la geometría es solo memorizar una lista interminable de propiedades. Mi objetivo es que aprendas a razonar cada figura, a perderle el miedo a los problemas difíciles descubriendo cuándo y cómo realizar trazos auxiliares con ingenio, y a disfrutar el proceso de resolver un ejercicio desde cero. Este curso será tu mejor puente para dar el salto del colegio hacia el nivel de preparación preuniversitaria con confianza y una base sólida. ¡Nos vemos en clase!',
    ],
  },
  {
    nombre: 'Percy Saul Mendoza Oscanoa',
    curso: 'Trigonometría',
    formacion: 'Estudiante de Ingeniería de Software en la UNI',
    presentacion: [
      '¡Hola! Soy estudiante de Ingeniería de Software en la UNI (sí, sobreviví al examen de admisión y ahora quiero ayudarte a ti a sobrevivir a las matemáticas).',
      'Sé que la Trigonometría puede parecer un idioma extraterrestre lleno de senos, cosenos y fórmulas interminables, pero mi misión es demostrarte que en realidad es súper fácil si te la explican en tu mismo idioma.',
    ],
    porQue: {
      titulo: '¿Por qué llevar clases conmigo?',
      puntos: [
        {
          titulo: 'Hackeamos las fórmulas',
          texto:
            'En la UNI aprendí los trucos más rápidos para resolver ejercicios sin complicarnos la vida. Aquí no vas a memorizar como robot; vas a entender de dónde sale todo.',
        },
        {
          titulo: 'Cero roche para preguntar',
          texto: 'Si no entiendes algo, lo explicamos de otra forma las veces que haga falta.',
        },
        {
          titulo: 'A tu ritmo',
          texto:
            'Ya sea que quieras salvar el bimestre, subir tus notas o ir calentando motores para la universidad, armamos el plan según lo que tú necesites.',
        },
      ],
    },
    cierre: '¡Matricúlate y hagamos que Trigonometría sea el curso en el que más te luces!',
  },
];

/** Lo que el alumno tendrá en la intranet (alcance del sistema, R5: PDFs en Drive y videos en YouTube). */
export const material: { titulo: string; icono: string; texto: string }[] = [
  { titulo: 'Separatas en PDF', icono: 'description', texto: 'Material de cada curso y semana.' },
  { titulo: 'Banco de preguntas', icono: 'quiz', texto: 'Práctica por curso, tema y dificultad, con solución.' },
  { titulo: 'Clases grabadas', icono: 'smart_display', texto: 'Para repasar cuando lo necesites.' },
];

export const pagos: { general: string; medios: Dato<string> } = {
  /** C-07 */
  general: 'Se acepta cualquier medio de pago.',
  /** Q-03 (respuesta parcial): tarjetas y PagoEfectivo aún por decidir. */
  medios: 'Transferencia bancaria, Yape o Plin.',
};

export const preguntasFrecuentes: Dato<{ pregunta: string; respuesta: string }[]> = [
  {
    pregunta: '¿Cuándo empieza y cuánto dura el ciclo?',
    respuesta:
      'Empieza el lunes 4 de enero de 2027 y termina el sábado 20 de febrero: 8 semanas, con el simulacro final el último sábado.',
  },
  {
    pregunta: '¿Las clases son en vivo?',
    respuesta:
      'Sí. Son en vivo por Google Meet, de lunes a viernes de 9:00 a. m. a 2:00 p. m., con receso de 11:20 a 11:40 a. m. De lunes a jueves se dicta la teoría de un curso por día y el viernes es de práctica: 1 hora y 10 minutos de ejercicios de cada curso. El enlace de cada clase está en tu intranet.',
  },
  {
    pregunta: '¿Qué pasa si falto a una clase?',
    respuesta:
      'La clase queda grabada en tu intranet, junto con las separatas y el banco de preguntas, para que te pongas al día cuando quieras.',
  },
  {
    pregunta: '¿Cómo son los simulacros?',
    respuesta:
      'Cada sábado rindes un simulacro en la intranet. Luego ves tu puntaje, el solucionario y tu puesto en el ranking. Las fechas están en el cronograma.',
  },
  {
    pregunta: '¿Para quién es el ciclo?',
    respuesta:
      'Para escolares de 1.º a 5.º de secundaria, para quienes ya terminaron el colegio y buscan una base antes de la pre, y para universitarios que quieren reforzar matemáticas antes de sus ciclos. Cada tema se trabaja por niveles (básico, intermedio y avanzado), así que avanzas según tu grado, tengas vacíos o quieras adelantarte.',
  },
  {
    pregunta: '¿Cómo me matriculo?',
    respuesta:
      'Llena la solicitud de matrícula en esta web; si eres menor de edad, la debe enviar o autorizar tu padre, madre o apoderado. Revisamos la solicitud y nos comunicamos contigo. Cuando se aprueba, te llega un correo para crear tu contraseña y entrar a la intranet.',
  },
  {
    pregunta: '¿Cuánto cuesta y cómo pago?',
    respuesta:
      'Escríbenos por WhatsApp al 999 286 799 o al 995 850 422 y te damos toda la información. Puedes pagar por transferencia bancaria, Yape o Plin.',
  },
  {
    pregunta: '¿Qué necesito para las clases?',
    respuesta:
      'Una computadora, laptop, tablet o celular con internet estable, un cuaderno para tus apuntes y ganas de practicar.',
  },
  {
    pregunta: '¿Entregan certificado?',
    respuesta: 'No. Son clases de reforzamiento para que llegues con una buena base a tu ciclo preuniversitario.',
  },
];
