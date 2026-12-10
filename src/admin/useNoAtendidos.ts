import { useEffect, useState } from 'react';
import { fs } from './datos';

/**
 * Cuántos documentos de `coleccion` tienen atendido == false, en vivo (onSnapshot).
 * Lo usa el menú del admin para el contador rojo (T-44). Cuesta una lectura por documento pendiente al abrir
 * el panel y una por cada cambio después. Si la consulta falla, devuelve 0 y el menú no muestra contador.
 */
export function useNoAtendidos(coleccion: string): number {
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    let activo = true;
    let dejar: (() => void) | undefined;
    fs().then(
      (f) => {
        if (!activo) return;
        dejar = f.onSnapshot(
          f.query(f.collection(f.db, coleccion), f.where('atendido', '==', false)),
          (snap) => setCantidad(snap.size),
          () => setCantidad(0),
        );
      },
      () => undefined,
    );
    return () => {
      activo = false;
      dejar?.();
    };
  }, [coleccion]);

  return cantidad;
}
