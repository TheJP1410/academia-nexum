import { useCallback, useEffect, useState } from 'react';

/**
 * Caché en memoria por sesión (docs/03 §Presupuesto de lecturas): volver a una pantalla no repite lecturas.
 * Las claves de datos personales incluyen el uid; además se vacía al cerrar sesión.
 */
const cache = new Map<string, unknown>();

export function limpiarCache() {
  cache.clear();
}

export function invalidar(prefijo: string) {
  for (const k of cache.keys()) if (k.startsWith(prefijo)) cache.delete(k);
}

export type EstadoDatos<T> =
  | { estado: 'cargando' }
  | { estado: 'error'; recargar: () => void }
  | { estado: 'listo'; datos: T; recargar: () => void };

/** Lee datos con caché. `clave` null = aún no se puede leer (falta un dato previo). */
export function useDatos<T>(clave: string | null, cargar: () => Promise<T>): EstadoDatos<T> {
  const [version, setVersion] = useState(0);
  const [resultado, setResultado] = useState<{ clave: string; ok: boolean; datos?: T } | null>(null);

  const recargar = useCallback(() => {
    if (clave) cache.delete(clave);
    setResultado(null);
    setVersion((v) => v + 1);
  }, [clave]);

  useEffect(() => {
    if (!clave || cache.has(clave)) return;
    let vigente = true;
    cargar().then(
      (datos) => {
        cache.set(clave, datos);
        if (vigente) setResultado({ clave, ok: true, datos });
      },
      () => vigente && setResultado({ clave, ok: false }),
    );
    return () => {
      vigente = false;
    };
    // `cargar` cambia en cada render; la clave identifica la consulta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, version]);

  if (clave && cache.has(clave)) return { estado: 'listo', datos: cache.get(clave) as T, recargar };
  if (resultado && resultado.clave === clave && !resultado.ok) return { estado: 'error', recargar };
  return { estado: 'cargando' };
}
