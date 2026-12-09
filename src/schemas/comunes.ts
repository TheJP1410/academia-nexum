import { z } from 'zod';

/** Validaciones compartidas por los formularios públicos (deben coincidir con firestore.rules). */

export const texto = (max: number, etiqueta = 'Este campo') =>
  z.string().trim().min(1, `${etiqueta} es obligatorio.`).max(max, `Máximo ${max} caracteres.`);

export const textoOpcional = (max: number) => z.string().trim().max(max, `Máximo ${max} caracteres.`);

export const dni = z
  .string()
  .trim()
  .regex(/^\d{8}$/, 'El DNI debe tener 8 dígitos.');

export const celular = z
  .string()
  .trim()
  .regex(/^9\d{8}$/, 'El celular debe tener 9 dígitos y empezar con 9.');

export const correo = z.string().trim().max(254, 'Máximo 254 caracteres.').pipe(z.email('Ingresa un correo válido.'));

/** "AAAA-MM-DD" (input type="date") que sea una fecha real, no futura y posterior a 1950. */
export const fechaPasada = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Ingresa una fecha válida.')
  .refine((v) => {
    const f = new Date(`${v}T12:00:00-05:00`);
    return !Number.isNaN(f.getTime()) && f.toISOString().slice(0, 10) === v;
  }, 'Ingresa una fecha válida.')
  .refine((v) => new Date(`${v}T00:00:00-05:00`).getTime() <= Date.now(), 'La fecha no puede ser futura.')
  .refine((v) => v >= '1950-01-01', 'Ingresa una fecha válida.');

export const aceptacion = (mensaje: string) => z.literal(true, { error: mensaje });
