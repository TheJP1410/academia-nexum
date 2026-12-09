import { useAuth } from '../auth/contexto';
import type { Perfil } from '../auth/tipos';

/** Perfil del alumno con sesión (la zona ya está protegida por RutaProtegida). */
export function usePerfil(): Perfil {
  const { sesion } = useAuth();
  if (sesion.estado !== 'con-perfil') throw new Error('usePerfil requiere una sesión con perfil.');
  return sesion.perfil;
}
