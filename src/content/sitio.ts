import { PENDIENTE, type Dato } from './pendiente';

/**
 * Datos generales del sitio. Fuente: docs/NEXUM_PROYECTO.md §1 (datos confirmados)
 * y docs/DECISIONES.md. Todo lo no confirmado va con PENDIENTE().
 */
export const sitio = {
  nombre: 'NEXUM',
  /** C-02 */
  tipo: 'Academia de matemáticas 100% virtual · Perú',
  /** Meta description por defecto (derivada de C-02, C-04 y C-05). */
  descripcion:
    'NEXUM, academia de matemáticas 100% virtual en Perú: Álgebra, Aritmética, Geometría y Trigonometría como base para tu ciclo preuniversitario.',
  /** URL por defecto de Firebase Hosting (dato confirmado). El nombre final depende de Q-15. */
  urlBase: 'https://academia-nexum-789c1.web.app',
  /** C-03 */
  ciclo: 'Verano NEXUM 2027',
};

/** Fechas del ciclo (Q-05). Formato ISO con zona horaria de Lima, ej. "2027-01-11T08:00:00-05:00". */
export const fechasCiclo: { inicio: Dato<string>; fin: Dato<string> } = {
  inicio: PENDIENTE('fecha y hora de inicio del ciclo (Q-05)'),
  fin: PENDIENTE('fecha de fin del ciclo (Q-05)'),
};

/** Contacto (Q-09). */
export const contacto: { correo: Dato<string>; telefono: Dato<string>; horario: Dato<string> } = {
  correo: PENDIENTE('correo de contacto (Q-09)'),
  telefono: PENDIENTE('teléfono de contacto (Q-09)'),
  horario: PENDIENTE('horario de atención (Q-09)'),
};

/** Datos legales del proveedor (Q-04). Necesarios para el Libro de Reclamaciones y los textos legales. */
export const datosLegales: {
  razonSocial: Dato<string>;
  ruc: Dato<string>;
  domicilio: Dato<string>;
  correoReclamos: Dato<string>;
} = {
  razonSocial: PENDIENTE('nombre o razón social (Q-04)'),
  ruc: PENDIENTE('RUC (Q-04)'),
  domicilio: PENDIENTE('domicilio legal (Q-04)'),
  correoReclamos: PENDIENTE('correo para reclamos y derechos ARCO (Q-04)'),
};

/**
 * Eventos del cronograma (Q-05, Q-06). En la Fase 7 vienen de Firestore (`eventosCronograma`).
 * Fechas en ISO ("2027-01-11").
 */
export const eventosCronograma: Dato<{ fecha: string; titulo: string; tipo: 'clase' | 'simulacro' | 'otro' }[]> =
  PENDIENTE('fechas de clases, simulacros y cierre del ciclo (Q-05, Q-06)');
