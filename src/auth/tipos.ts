/** Perfil de acceso (docs/03_modelo_de_datos.md, users/{uid}). */
export type Rol = 'alumno' | 'admin';

export interface Perfil {
  uid: string;
  rol: Rol;
  nombre: string;
  email: string;
  activo: boolean;
}

export type Sesion =
  | { estado: 'cargando' }
  /** Sin sesión. porSalida = la cerró el propio usuario con "Cerrar sesión". */
  | { estado: 'anonimo'; porSalida?: boolean }
  /** Hay sesión de Firebase pero no existe users/{uid}. */
  | { estado: 'sin-perfil'; uid: string }
  /** No se pudo leer el perfil (sin conexión, etc.). */
  | { estado: 'error'; uid: string }
  | { estado: 'con-perfil'; perfil: Perfil };
