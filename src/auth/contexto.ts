import { createContext, useContext } from 'react';
import type { Rol, Sesion } from './tipos';

export interface ValorAuth {
  sesion: Sesion;
  cerrarSesion: () => Promise<void>;
}

export const AuthContext = createContext<ValorAuth | null>(null);

export function useAuth(): ValorAuth {
  const valor = useContext(AuthContext);
  if (!valor) throw new Error('useAuth debe usarse dentro de <AuthProvider>.');
  return valor;
}

/** Rol del usuario con perfil válido, o null mientras carga / sin sesión / sin perfil. */
export function useRole(): Rol | null {
  const { sesion } = useAuth();
  return sesion.estado === 'con-perfil' ? sesion.perfil.rol : null;
}
