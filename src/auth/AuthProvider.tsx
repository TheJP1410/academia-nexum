import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AuthContext, type ValorAuth } from './contexto';
import { cerrarSesion, escucharSesion } from './servicio';
import type { Sesion } from './tipos';

/** Sesión de Firebase + perfil de users/{uid}. Envuelve solo las zonas privadas. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion>({ estado: 'cargando' });

  useEffect(() => {
    let activo = true;
    let dejar: (() => void) | undefined;
    escucharSesion((s) => {
      if (activo) setSesion(s);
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

  const valor = useMemo<ValorAuth>(() => ({ sesion, cerrarSesion }), [sesion]);
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
