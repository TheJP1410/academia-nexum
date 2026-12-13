import type { Dato } from './pendiente';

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
  /** Sitio de Firebase Hosting elegido por el usuario (Q-15). */
  urlBase: 'https://academianexum.web.app',
  /** C-03 */
  ciclo: 'Verano NEXUM 2027',
};

/**
 * Fechas del ciclo (Q-05, respondida el 2026-12-09). Formato ISO con zona horaria de Lima.
 * 8 semanas: del lunes 4 de enero al sábado 20 de febrero de 2027 (7 semanas de clases + el 2.º simulacro, final).
 */
export const fechasCiclo: { inicio: Dato<string>; fin: Dato<string> } = {
  inicio: '2027-01-04T09:00:00-05:00',
  fin: '2027-02-20',
};

/** Contacto (Q-09). */
export const contacto: {
  correo: Dato<string>;
  telefono: Dato<string>;
  horario: Dato<string>;
  instagram: { usuario: string; url: string };
} = {
  correo: 'nexum.academia.10@gmail.com',
  /** Dato del usuario (2026-12-13). */
  instagram: { usuario: '@nexum.academia.10', url: 'https://www.instagram.com/nexum.academia.10/' },
  telefono: '999 286 799 / 995 850 422 (también WhatsApp)',
  horario: 'Lunes a sábado, de 8:00 a. m. a 8:00 p. m.',
};

/**
 * Datos legales del proveedor (Q-04, respondida el 2026-12-09). La academia no tiene RUC ni es empresa:
 * el responsable es una persona natural. Es 100% virtual, sin local de atención. Revisión legal: M14.
 */
export const datosLegales: {
  nombreComercial: string;
  responsable: Dato<string>;
  /** null: no tiene RUC. */
  ruc: Dato<string> | null;
  domicilio: Dato<string>;
  correoReclamos: Dato<string>;
} = {
  nombreComercial: 'NEXUM',
  responsable: 'Jean Paul Tomas Beltran Mendoza (persona natural)',
  ruc: null,
  domicilio: 'Atención 100% virtual (sin local de atención al público)',
  correoReclamos: 'nexum.academia.10@gmail.com',
};

export type TipoEvento = 'clase' | 'practica' | 'examen' | 'simulacro' | 'concurso' | 'otro';

/** Eventos del cronograma (Q-05, Q-06). Fechas en ISO ("2027-01-09"). Los sábados son de simulacro. */
export const eventosCronograma: Dato<{ fecha: string; titulo: string; tipo: TipoEvento }[]> = [
  {
    fecha: '2026-12-27',
    titulo: 'Examen del concurso de becas (gratis, de 10:00 a. m. a 12:00 p. m.)',
    tipo: 'concurso',
  },
  { fecha: '2027-01-04', titulo: 'Inicio de clases', tipo: 'clase' },
  { fecha: '2027-01-09', titulo: '1.er examen semanal', tipo: 'examen' },
  { fecha: '2027-01-16', titulo: '2.º examen semanal', tipo: 'examen' },
  { fecha: '2027-01-23', titulo: '3.er examen semanal', tipo: 'examen' },
  { fecha: '2027-01-30', titulo: '1.er simulacro', tipo: 'simulacro' },
  { fecha: '2027-02-06', titulo: '4.º examen semanal', tipo: 'examen' },
  { fecha: '2027-02-13', titulo: '5.º examen semanal', tipo: 'examen' },
  { fecha: '2027-02-20', titulo: '2.º simulacro (final) y cierre del ciclo', tipo: 'simulacro' },
];
