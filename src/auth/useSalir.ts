import { useNavigate } from 'react-router';
import { useAuth } from './contexto';

/** Cierra la sesión y vuelve al login. */
export function useSalir() {
  const { cerrarSesion } = useAuth();
  const navigate = useNavigate();
  return async () => {
    await cerrarSesion();
    navigate('/login', { replace: true, state: { sesionCerrada: true } });
  };
}
