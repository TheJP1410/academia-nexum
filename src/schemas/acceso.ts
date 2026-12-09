import { z } from 'zod';
import { correo } from './comunes';

export const esquemaLogin = z.object({
  correo,
  contrasena: z.string().min(1, 'Ingresa tu contraseña.').max(128, 'Máximo 128 caracteres.'),
});
export type FormLogin = z.infer<typeof esquemaLogin>;

export const esquemaRecuperar = z.object({ correo });
export type FormRecuperar = z.infer<typeof esquemaRecuperar>;

/** Cambio de contraseña desde el perfil (Firebase exige al menos 6 caracteres; se piden 8). */
export const esquemaCambioContrasena = z
  .object({
    actual: z.string().min(1, 'Ingresa tu contraseña actual.').max(128, 'Máximo 128 caracteres.'),
    nueva: z.string().min(8, 'Usa al menos 8 caracteres.').max(128, 'Máximo 128 caracteres.'),
    repetir: z.string(),
  })
  .refine((d) => d.nueva === d.repetir, { path: ['repetir'], message: 'Las contraseñas no coinciden.' })
  .refine((d) => d.nueva !== d.actual, { path: ['nueva'], message: 'Usa una contraseña distinta de la actual.' });
export type FormCambioContrasena = z.infer<typeof esquemaCambioContrasena>;
