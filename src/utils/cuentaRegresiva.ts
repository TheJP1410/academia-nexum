export interface TiempoRestante {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  /** true si la fecha objetivo ya pasó (todo queda en 0, nunca negativo). */
  terminado: boolean;
}

/** Tiempo que falta para `objetivo` (ISO) desde `ahora` (ms). Fecha inválida → null. */
export function tiempoRestante(objetivo: string, ahora: number): TiempoRestante | null {
  const fin = Date.parse(objetivo);
  if (Number.isNaN(fin)) return null;
  const restante = Math.max(0, fin - ahora);
  const total = Math.floor(restante / 1000);
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
    terminado: restante === 0,
  };
}

/** "11 de enero de 2027" en hora de Lima. Una fecha sin hora ("2027-01-11") se toma como ese día en Lima. */
export function fechaLarga(iso: string): string {
  const completa = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00-05:00` : iso;
  return new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'America/Lima' }).format(new Date(completa));
}
