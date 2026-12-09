/**
 * Marcador de dato faltante (regla R2: no inventar datos).
 *
 * Uso en src/content/:  telefono: PENDIENTE('teléfono de contacto (Q-09)')
 * En la interfaz se muestra como "[Pendiente: …]".
 * Todo marcador debe figurar en docs/PENDIENTES.md.
 * `npm run check:pendientes` falla mientras quede alguno en src/.
 */
export interface Pendiente {
  readonly __pendiente: true;
  readonly descripcion: string;
}

export function PENDIENTE(descripcion: string): Pendiente {
  return Object.freeze({ __pendiente: true as const, descripcion });
}

export function esPendiente(valor: unknown): valor is Pendiente {
  return typeof valor === 'object' && valor !== null && (valor as { __pendiente?: unknown }).__pendiente === true;
}

/** Texto que se muestra en la interfaz para un dato pendiente. */
export function textoPendiente(p: Pendiente): string {
  return `[Pendiente: ${p.descripcion}]`;
}

/** Un dato de contenido: o el valor real, o un marcador PENDIENTE. */
export type Dato<T> = T | Pendiente;
