/** Perfil de acceso (docs/03_modelo_de_datos.md, users/{uid}). */
export type Rol = 'alumno' | 'admin' | 'docente';

export interface Perfil {
  uid: string;
  rol: Rol;
  nombre: string;
  email: string;
  activo: boolean;
  /** Curso que dicta (docente, o admin que también es docente; T-47). */
  cursoSlug?: string;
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
