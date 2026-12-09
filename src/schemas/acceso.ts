import { z } from 'zod';
import { correo } from './comunes';

export const esquemaLogin = z.object({
  correo,
  contrasena: z.string().min(1, 'Ingresa tu contraseña.').max(128, 'Máximo 128 caracteres.'),
});
export type FormLogin = z.infer<typeof esquemaLogin>;

export const esquemaRecuperar = z.object({ correo });
export type FormRecuperar = z.infer<typeof esquemaRecuperar>;
