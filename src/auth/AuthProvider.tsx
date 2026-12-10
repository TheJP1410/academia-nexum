import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AuthContext, type ValorAuth } from './contexto';
import { cerrarSesion, escucharSesion } from './servicio';
import { olvidarSesion, recordarSesion } from './sesionRecordada';
import type { Sesion } from './tipos';

/** Sesión de Firebase + perfil de users/{uid}. Envuelve solo las zonas privadas. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion>({ estado: 'cargando' });
  const saliendo = useRef(false);

  useEffect(() => {
    let activo = true;
    let dejar: (() => void) | undefined;
    escucharSesion((s) => {
      if (!activo) return;
      if (s.estado === 'anonimo' && saliendo.current) {
        saliendo.current = false;
        setSesion({ estado: 'anonimo', porSalida: true });
      } else setSesion(s);
    }).then(
      (fn) => {
        if (activo) dejar = fn;
        else fn();
      },
      () => {
        if (activo) setSesion({ estado: 'error', uid: '' });
      },
    );
    return () => {
      activo = false;
      dejar?.();
    };
  }, []);

  // Avisa al sitio público si hay sesión (T-43). Mientras carga o si falla la lectura del perfil, se deja como estaba.
  useEffect(() => {
    if (sesion.estado === 'con-perfil' && sesion.perfil.activo) recordarSesion(sesion.perfil.rol);
    else if (sesion.estado === 'anonimo' || sesion.estado === 'sin-perfil' || sesion.estado === 'con-perfil')
      olvidarSesion();
  }, [sesion]);

  const valor = useMemo<ValorAuth>(
    () => ({
      sesion,
      cerrarSesion: async () => {
        saliendo.current = true;
        try {
          await cerrarSesion();
        } catch (e) {
          saliendo.current = false;
          throw e;
        }
      },
    }),
    [sesion],
  );
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
