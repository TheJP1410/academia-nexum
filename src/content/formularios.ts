import type { OpcionSelect } from '../components/ui/Select';

/** Etiquetas de las opciones de los formularios (los valores están en src/schemas/). */

export const opcionesGrado: OpcionSelect[] = [
  { valor: '4sec', etiqueta: '4.º de secundaria' },
  { valor: '5sec', etiqueta: '5.º de secundaria' },
  { valor: 'egresado', etiqueta: 'Egresado' },
];

export const opcionesParentesco: OpcionSelect[] = [
  { valor: 'padre', etiqueta: 'Padre' },
  { valor: 'madre', etiqueta: 'Madre' },
  { valor: 'apoderado', etiqueta: 'Apoderado' },
];

/** T-10: UNALM y UNFV solo si se confirma (Q-17). */
export const opcionesUniversidad: OpcionSelect[] = [
  { valor: 'UNI', etiqueta: 'UNI' },
  { valor: 'UNMSM', etiqueta: 'UNMSM (San Marcos)' },
  { valor: 'PUCP', etiqueta: 'PUCP' },
  { valor: 'UNAC', etiqueta: 'UNAC (Callao)' },
  { valor: 'otra', etiqueta: 'Otra / Aún por definir' },
];

/** Mientras no se definan los turnos (Q-06) la solicitud se guarda con este valor. */
export const TURNO_POR_DEFINIR = 'por-definir';
