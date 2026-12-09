import type { Intento, Simulacro, Solucionario } from './tipos';

export type EstadoSimulacro = 'proximo' | 'abierto' | 'rendido' | 'cerrado' | 'resultados';

/** Estado de un simulacro para el alumno (T-03, T-05). */
export function estadoSimulacro(s: Simulacro, intento: Intento | null, ahora = new Date()): EstadoSimulacro {
  if (s.resultadosPublicados) return 'resultados';
  if (intento) return 'rendido';
  if (ahora < s.disponibleDesde) return 'proximo';
  if (ahora > s.disponibleHasta) return 'cerrado';
  return 'abierto';
}

/** Segundos que quedan: lo que ocurra primero entre la duración y el cierre de la ventana. */
export function segundosRestantes(s: Simulacro, iniciadoEn: Date, ahora = new Date()): number {
  const fin = Math.min(iniciadoEn.getTime() + s.duracionMin * 60_000, s.disponibleHasta.getTime());
  return Math.max(0, Math.floor((fin - ahora.getTime()) / 1000));
}

export function aciertos(respuestas: (number | null)[], s: Solucionario): number {
  return respuestas.filter((r, i) => r !== null && r === s.respuestas[i]).length;
}

/** Progreso guardado en este navegador mientras se rinde (docs/05: progreso en localStorage). */
export interface Progreso {
  iniciadoEn: string;
  respuestas: (number | null)[];
}

const claveProgreso = (simId: string, uid: string) => `nexum:simulacro:${simId}:${uid}`;

export function leerProgreso(simId: string, uid: string, total: number): Progreso | null {
  try {
    const p = JSON.parse(localStorage.getItem(claveProgreso(simId, uid)) ?? 'null') as Progreso | null;
    if (!p || !Array.isArray(p.respuestas) || p.respuestas.length !== total) return null;
    return p;
  } catch {
    return null;
  }
}

export function guardarProgreso(simId: string, uid: string, p: Progreso) {
  try {
    localStorage.setItem(claveProgreso(simId, uid), JSON.stringify(p));
  } catch {
    /* sin espacio o modo privado: se sigue sin guardar */
  }
}

export function borrarProgreso(simId: string, uid: string) {
  localStorage.removeItem(claveProgreso(simId, uid));
}
