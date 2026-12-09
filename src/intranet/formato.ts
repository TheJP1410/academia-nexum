import { buscarCurso } from '../content/cursos';

/** Formatos de fecha y moneda en hora de Lima. */
const ZONA = 'America/Lima';

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('es-PE', { timeZone: ZONA, ...o });
const fFecha = fmt({ day: 'numeric', month: 'long', year: 'numeric' });
const fCorta = fmt({ day: 'numeric', month: 'short' });
const fFechaHora = fmt({ weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
const fHora = fmt({ day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const fMes = fmt({ month: 'long', year: 'numeric' });

export const fecha = (d: Date) => fFecha.format(d);
export const fechaCorta = (d: Date) => fCorta.format(d);
export const fechaHora = (d: Date) => fFechaHora.format(d);
export const fechaHoraCorta = (d: Date) => fHora.format(d);
export const mes = (d: Date) => fMes.format(d);

/** "AAAA-MM-DD" del día en Lima. */
export function diaLima(d: Date): string {
  return fmt({ year: 'numeric', month: '2-digit', day: '2-digit' }).format(d).split('/').reverse().join('-');
}

export const soles = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const nota = (n: number) => n.toLocaleString('es-PE', { maximumFractionDigits: 1 });

export const LETRAS = ['A', 'B', 'C', 'D', 'E'];

export function promedio(valores: number[]): number | null {
  if (valores.length === 0) return null;
  return Math.round((valores.reduce((a, b) => a + b, 0) / valores.length) * 10) / 10;
}

/** "vencido" se calcula al mostrar si la cuota sigue pendiente y ya pasó su fecha (docs/03, pagos). */
export function estadoPago(p: { estado: 'pendiente' | 'pagado' | 'vencido'; vence: Date }, ahora = new Date()) {
  return p.estado === 'pendiente' && p.vence < ahora ? 'vencido' : p.estado;
}

/** Porcentaje de asistencia: presente y tardanza cuentan como asistencia. */
export function porcentajeAsistencia(estados: string[]): number | null {
  if (estados.length === 0) return null;
  return Math.round((estados.filter((e) => e !== 'falta').length / estados.length) * 100);
}

export const nombreCurso = (slug: string) => buscarCurso(slug)?.nombre ?? slug;
