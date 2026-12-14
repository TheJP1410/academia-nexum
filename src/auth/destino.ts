import { ZONA_ADMIN, ZONA_ALUMNO, ZONA_DOCENTE } from '../rutas';
import type { Rol } from './tipos';

export function inicioSegunRol(rol: Rol): string {
  return rol === 'admin' ? ZONA_ADMIN : rol === 'docente' ? ZONA_DOCENTE : ZONA_ALUMNO;
}

/**
 * Adónde ir después del login. Solo se acepta una ruta interna de la zona del rol
 * (evita redirecciones abiertas como "//sitio-malicioso.com").
 */
export function destinoTrasLogin(rol: Rol, pedido: string | null): string {
  const zona = inicioSegunRol(rol);
  if (!pedido || !pedido.startsWith('/') || pedido.startsWith('//') || pedido.includes('\\')) return zona;
  return pedido === zona || pedido.startsWith(`${zona}/`) ? pedido : zona;
}
