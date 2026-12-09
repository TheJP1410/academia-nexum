/** Utilidades puras del panel admin (fechas de Lima en inputs, enlaces, CSV). */

const partes = (d: Date) =>
  Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Lima',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  );

/** Date → "AAAA-MM-DD" (input date) en hora de Lima. */
export function aInputFecha(d: Date | undefined): string {
  if (!d) return '';
  const p = partes(d);
  return `${p.year}-${p.month}-${p.day}`;
}

/** Date → "AAAA-MM-DDTHH:mm" (input datetime-local) en hora de Lima. */
export function aInputFechaHora(d: Date | undefined): string {
  if (!d) return '';
  const p = partes(d);
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** "AAAA-MM-DD" → mediodía de Lima (no se corre de día). Lima no tiene horario de verano. */
export function deInputFecha(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const d = new Date(`${v}T12:00:00-05:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function deInputFechaHora(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return null;
  const d = new Date(`${v}:00-05:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Extrae el id de 11 caracteres de un enlace de YouTube (watch, youtu.be, embed, shorts, live) o del id suelto. */
export function extraerYoutubeId(v: string): string | null {
  const s = v.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  let url: URL;
  try {
    url = new URL(s);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = url.pathname.slice(1).split('/')[0] ?? null;
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ?? null;
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

export const esEnlaceDrive = (v: string) => /^https:\/\/drive\.google\.com\/.+/.test(v.trim());
export const esEnlaceMeet = (v: string) => /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/.test(v.trim());

/** Lee CSV (coma o punto y coma) o texto pegado desde Excel (tabulaciones). Respeta comillas. */
export function leerTabla(texto: string): string[][] {
  const limpio = texto.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const primera = limpio.split('\n')[0] ?? '';
  const sep = primera.includes('\t') ? '\t' : primera.split(';').length > primera.split(',').length ? ';' : ',';
  const filas: string[][] = [];
  let fila: string[] = [];
  let celda = '';
  let comillas = false;
  for (let i = 0; i < limpio.length; i++) {
    const c = limpio[i]!;
    if (comillas) {
      if (c === '"' && limpio[i + 1] === '"') {
        celda += '"';
        i++;
      } else if (c === '"') comillas = false;
      else celda += c;
    } else if (c === '"' && celda === '') comillas = true;
    else if (c === sep) {
      fila.push(celda.trim());
      celda = '';
    } else if (c === '\n') {
      fila.push(celda.trim());
      filas.push(fila);
      fila = [];
      celda = '';
    } else celda += c;
  }
  if (celda !== '' || fila.length > 0) {
    fila.push(celda.trim());
    filas.push(fila);
  }
  return filas.filter((f) => f.some((x) => x !== ''));
}

/**
 * CSV que Excel en español abre bien: UTF-8 con BOM, separador punto y coma (con coma todo cae
 * en una sola columna, M19) y comillas cuando hace falta.
 */
export function aCsv(filas: (string | number | null | undefined)[][]): string {
  const celda = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? '' : String(v);
    // Evita que Excel interprete fórmulas (inyección CSV).
    const seguro = /^[=+\-@\t\r]/.test(s) && !/^-?\d+([.,]\d+)?$/.test(s) ? `'${s}` : s;
    return /[",\n;]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro;
  };
  return '\uFEFF' + filas.map((f) => f.map(celda).join(';')).join('\r\n');
}

export function descargarCsv(nombre: string, filas: (string | number | null | undefined)[][]) {
  const url = URL.createObjectURL(new Blob([aCsv(filas)], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(url);
}

/** Nota escrita con coma o punto ("15,5") → número 0–20, o null si no es válida. */
export function leerNota(v: string): number | null {
  const s = v.trim().replace(',', '.');
  if (!/^\d{1,2}(\.\d{1,2})?$/.test(s)) return null;
  const n = Number(s);
  return n >= 0 && n <= 20 ? n : null;
}

/** "Nombre A." a partir de nombres y apellidos (Q-12). */
export function nombreCorto(nombres: string, apellidos: string): string {
  const nombre = nombres.trim().split(/\s+/)[0] ?? '';
  const inicial = apellidos.trim().charAt(0).toUpperCase();
  return inicial ? `${nombre} ${inicial}.` : nombre;
}

/** Contraseña temporal aleatoria (el alumno define la suya con el correo de restablecimiento). */
export function contrasenaTemporal(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return (
    btoa(String.fromCharCode(...bytes))
      .replace(/[^A-Za-z0-9]/g, '')
      .slice(0, 24) + 'aA1!'
  );
}

/** "Semana 1: Título — tema; tema" por línea ⇄ estructura del sílabo. */
export function leerSemanas(texto: string): { n: number; titulo: string; temas: string[] }[] | string {
  const lineas = texto
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const semanas = [];
  for (const [i, l] of lineas.entries()) {
    const m = l.match(/^(?:semana\s*)?(\d+)\s*[:.-]\s*([^—|]+?)\s*(?:[—|]\s*(.*))?$/i);
    if (!m) return `Línea ${i + 1}: usa el formato "Semana 1: Título — tema; tema".`;
    semanas.push({
      n: Number(m[1]),
      titulo: m[2]!.trim(),
      temas: (m[3] ?? '')
        .split(';')
        .map((x) => x.trim())
        .filter(Boolean),
    });
  }
  return semanas;
}

/** Id estable por alumno, curso y evaluación: volver a guardar reemplaza la nota. */
export const idNota = (uid: string, curso: string, evaluacion: string) =>
  `${uid}_${curso}_${evaluacion
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;
