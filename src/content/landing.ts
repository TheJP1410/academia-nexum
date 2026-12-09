import { PENDIENTE, type Dato } from './pendiente';
import { sitio } from './sitio';

/**
 * Textos de la landing.
 * Decisión T-18: solo se publican frases que salen de datos confirmados (C-02 a C-08, T-10).
 * Los textos que redactó Stitch (PT-01 a PT-09) no se usan hasta que el usuario los apruebe.
 */

export const hero = {
  insignia: `Ciclo ${sitio.ciclo} · 100% virtual`,
  titulo: sitio.ciclo,
  /** C-04 y C-05 */
  bajada:
    'Álgebra, Aritmética, Geometría y Trigonometría para que llegues con una base sólida a tu ciclo preuniversitario.',
  /** Frase de marketing del hero (PT-01). */
  lema: PENDIENTE('frase principal del hero (PT-01)') as Dato<string>,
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

/** C-06 */
export const perfiles: { titulo: string; icono: string }[] = [
  { titulo: 'Escolares de 4.º y 5.º de secundaria', icono: 'school' },
  { titulo: 'Egresados', icono: 'trending_up' },
  { titulo: 'Alumnos con vacíos en matemáticas', icono: 'construction' },
  { titulo: 'Alumnos que quieren adelantarse', icono: 'rocket_launch' },
];

export const nosotros: { mision: Dato<string>; vision: Dato<string>; porQue: Dato<string> } = {
  mision: PENDIENTE('misión (PT-03)'),
  vision: PENDIENTE('visión (PT-03)'),
  porQue: PENDIENTE('beneficios de estudiar en NEXUM (PT-04)'),
};

export const metodologia: Dato<string> = PENDIENTE('metodología de trabajo (PT-06)');

export const horarios: { modalidad: string; turnos: string; cursosPorDia: Dato<string>; plataforma: string } = {
  modalidad: '100% virtual',
  /** Q-06 (respuesta parcial). */
  turnos: 'Turno mañana: de 8:00 a. m. a 2:00 p. m., con un descanso.',
  cursosPorDia: PENDIENTE('qué curso se dicta cada día (Q-06)'),
  /** Q-01: el enlace de Meet se crea para cada clase. */
  plataforma: 'Google Meet. El enlace de cada clase se comparte en la intranet.',
};

export const docentes: Dato<{ nombre: string; curso: string; formacion: string }[]> = PENDIENTE(
  'docentes: nombre, curso, formación y autorización de publicación (Q-08)',
);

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

export const preguntasFrecuentes: Dato<{ pregunta: string; respuesta: string }[]> = PENDIENTE(
  'preguntas frecuentes y sus respuestas (PT-08)',
);
