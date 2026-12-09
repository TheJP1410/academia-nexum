import { useAuth } from './contexto';

/** Cierra la sesión; la ruta protegida lleva al login con el aviso "Cerraste sesión". */
export function useSalir() {
  return useAuth().cerrarSesion;
}
