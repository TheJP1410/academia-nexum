import { z } from 'zod';
import { aceptacion, correo, texto, textoOpcional } from './comunes';

export const esquemaReclamacion = z
  .object({
    nombres: texto(120, 'El nombre'),
    tipoDoc: z.enum(['DNI', 'CE'], { error: 'Selecciona el tipo de documento.' }),
    numeroDoc: z.string().trim(),
    domicilio: textoOpcional(200),
    telefono: z
      .string()
      .trim()
      .regex(/^\d{7,9}$/, 'Ingresa un teléfono de 7 a 9 dígitos.'),
    correo,
    menorDeEdad: z.boolean(),
    apoderadoNombres: textoOpcional(120),
    apoderadoDoc: z.string().trim(),
    descripcionBien: texto(300, 'La descripción'),
    montoReclamado: z
      .string()
      .trim()
      .regex(/^(\d{1,7}(\.\d{1,2})?)?$/, 'Ingresa un monto válido (ej. 150.50).'),
    tipo: z.enum(['reclamo', 'queja'], { error: 'Selecciona el tipo.' }),
    detalle: texto(3000, 'El detalle'),
    pedido: texto(3000, 'El pedido'),
    declaracion: aceptacion('Debes declarar que los datos son verdaderos.'),
  })
  .superRefine((d, ctx) => {
    const doc = d.tipoDoc === 'DNI' ? /^\d{8}$/ : /^[A-Za-z0-9]{6,12}$/;
    if (!doc.test(d.numeroDoc))
      ctx.addIssue({
        code: 'custom',
        path: ['numeroDoc'],
        message: d.tipoDoc === 'DNI' ? 'El DNI debe tener 8 dígitos.' : 'Ingresa un carné válido (6 a 12 caracteres).',
      });
    if (d.menorDeEdad) {
      if (!d.apoderadoNombres)
        ctx.addIssue({
          code: 'custom',
          path: ['apoderadoNombres'],
          message: 'Ingresa el nombre del padre, madre o apoderado.',
        });
      if (!/^\d{8}$/.test(d.apoderadoDoc))
        ctx.addIssue({ code: 'custom', path: ['apoderadoDoc'], message: 'El DNI debe tener 8 dígitos.' });
    }
  });

export type FormReclamacion = z.infer<typeof esquemaReclamacion>;
