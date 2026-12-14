import { useSyncExternalStore } from 'react';
import { inicioSegunRol } from './destino';
import type { Rol } from './tipos';

/**
 * Aviso para el sitio público de que hay una sesión abierta en este navegador (T-43).
 * El sitio público no carga Firebase Auth (rendimiento, PD-22), así que no sabe por sí mismo si hay sesión.
 * AuthProvider guarda aquí solo el rol (sin nombre ni correo) y lo borra al cerrar sesión. No da acceso a nada:
 * las rutas privadas y las reglas de Firestore siguen comprobando la sesión real.
 */
const CLAVE = 'nexum:sesion';
const EVENTO = 'nexum:sesion';

function leer(): Rol | null {
  try {
    const v = window.localStorage.getItem(CLAVE);
    return v === 'alumno' || v === 'admin' || v === 'docente' ? v : null;
  } catch {
    return null;
  }
}

function escribir(rol: Rol | null) {
  try {
    if (rol) window.localStorage.setItem(CLAVE, rol);
    else window.localStorage.removeItem(CLAVE);
  } catch {
    // Almacenamiento bloqueado (modo privado estricto): el encabezado muestra "Intranet", sin más.
  }
  window.dispatchEvent(new Event(EVENTO));
}

export function recordarSesion(rol: Rol) {
  if (leer() !== rol) escribir(rol);
}

export function olvidarSesion() {
  if (leer() !== null) escribir(null);
}

function suscribir(avisar: () => void) {
  // "storage" llega cuando otra pestaña cambia la sesión; EVENTO, cuando cambia en esta.
  window.addEventListener('storage', avisar);
  window.addEventListener(EVENTO, avisar);
  return () => {
    window.removeEventListener('storage', avisar);
    window.removeEventListener(EVENTO, avisar);
  };
}

/** Rol con sesión abierta en este navegador, o null. En el HTML prerenderizado siempre es null (sin diferencia al hidratar). */
export function useSesionRecordada(): Rol | null {
  return useSyncExternalStore(suscribir, leer, () => null);
}

export function accesoSegunSesion(rol: Rol | null): { a: string; etiqueta: string } {
  if (rol === 'admin') return { a: inicioSegunRol(rol), etiqueta: 'Panel admin' };
  if (rol === 'docente') return { a: inicioSegunRol(rol), etiqueta: 'Panel docente' };
  if (rol === 'alumno') return { a: inicioSegunRol(rol), etiqueta: 'Mi intranet' };
  return { a: '/login', etiqueta: 'Intranet' };
}
