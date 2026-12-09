import { z } from 'zod';
import { aceptacion, correo, texto } from './comunes';

export const esquemaContacto = z.object({
  nombre: texto(120, 'El nombre'),
  correo,
  telefono: z
    .string()
    .trim()
    .regex(/^(9\d{8})?$/, 'El celular debe tener 9 dígitos y empezar con 9.'),
  mensaje: texto(2000, 'El mensaje'),
  aceptaPrivacidad: aceptacion('Debes aceptar la política de privacidad.'),
});

export type FormContacto = z.infer<typeof esquemaContacto>;
