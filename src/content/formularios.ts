import type { OpcionSelect } from '../components/ui/Select';

/** Etiquetas de las opciones de los formularios (los valores están en src/schemas/). */

export const opcionesGrado: OpcionSelect[] = [
  { valor: '1sec', etiqueta: '1.º de secundaria' },
  { valor: '2sec', etiqueta: '2.º de secundaria' },
  { valor: '3sec', etiqueta: '3.º de secundaria' },
  { valor: '4sec', etiqueta: '4.º de secundaria' },
  { valor: '5sec', etiqueta: '5.º de secundaria' },
  { valor: 'egresado', etiqueta: 'Ya terminé el colegio' },
  { valor: 'universitario', etiqueta: 'Estudiante universitario' },
];

export const opcionesParentesco: OpcionSelect[] = [
  { valor: 'padre', etiqueta: 'Padre' },
  { valor: 'madre', etiqueta: 'Madre' },
  { valor: 'apoderado', etiqueta: 'Apoderado' },
];

/** Q-17: lista confirmada por el usuario (UNI, UNMSM, UNALM, UNFV, UNAC) + PUCP del documento maestro. */
export const opcionesUniversidad: OpcionSelect[] = [
  { valor: 'UNI', etiqueta: 'UNI' },
  { valor: 'UNMSM', etiqueta: 'UNMSM (San Marcos)' },
  { valor: 'UNALM', etiqueta: 'UNALM (La Molina)' },
  { valor: 'UNFV', etiqueta: 'UNFV (Federico Villarreal)' },
  { valor: 'UNAC', etiqueta: 'UNAC (Callao)' },
  { valor: 'PUCP', etiqueta: 'PUCP' },
  { valor: 'otra', etiqueta: 'Otra universidad' },
  { valor: 'indeciso', etiqueta: 'Aún no lo decido' },
];

/** Q-06: hay un solo turno (mañana), así que la solicitud lo guarda sin preguntarlo. */
export const TURNO_MATRICULA = 'manana';
