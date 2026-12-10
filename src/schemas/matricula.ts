import { z } from 'zod';
import { aceptacion, celular, correo, dni, fechaPasada, texto } from './comunes';

/** 1.º a 5.º de secundaria, quienes ya terminaron el colegio y universitarios (2026-12-09, C-06). */
export const GRADOS = ['1sec', '2sec', '3sec', '4sec', '5sec', 'egresado', 'universitario'] as const;
export type Grado = (typeof GRADOS)[number];
export const PARENTESCOS = ['padre', 'madre', 'apoderado'] as const;
/** T-10 */
export const UNIVERSIDADES = ['UNI', 'UNMSM', 'UNALM', 'UNFV', 'UNAC', 'PUCP', 'otra', 'indeciso'] as const;

export const pasoAlumno = z.object({
  nombres: texto(80, 'El nombre'),
  apellidos: texto(80, 'El apellido'),
  dni,
  fechaNacimiento: fechaPasada,
  colegio: texto(120, 'El colegio'),
  grado: z.enum(GRADOS, { error: 'Selecciona el grado.' }),
  /** Correo del alumno para su cuenta de la intranet (Q-11). Opcional: si falta, el admin lo completa al aprobar. */
  correo: z.union([z.literal(''), correo]).optional(),
});

export const pasoApoderado = z.object({
  nombre: texto(120, 'El nombre'),
  parentesco: z.enum(PARENTESCOS, { error: 'Selecciona el parentesco.' }),
  dni,
  celular,
  correo,
});

export const pasoConfirmacion = z.object({
  /** Turnos dependen de Q-06; mientras tanto se guarda 'por-definir'. */
  turno: texto(40, 'El turno'),
  universidadObjetivo: z.enum(UNIVERSIDADES, { error: 'Selecciona una opción.' }),
  aceptaPrivacidad: aceptacion('Debes aceptar la política de privacidad.'),
});

export const esquemaMatricula = z.object({
  alumno: pasoAlumno,
  apoderado: pasoApoderado,
  confirmacion: pasoConfirmacion,
});

export type FormMatricula = z.infer<typeof esquemaMatricula>;
