import type { MotivoError } from '../content/acceso';
import { limpiarCache } from '../intranet/useDatos';
import type { Perfil, Sesion } from './tipos';

/**
 * Firebase Authentication + perfil en users/{uid}. Firebase se carga bajo demanda
 * para no sumar peso al sitio público.
 */
async function cargar() {
  const [{ auth, db }, fa, fs] = await Promise.all([
    import('../lib/firebase'),
    import('firebase/auth'),
    import('firebase/firestore'),
  ]);
  auth.languageCode = 'es';
  return { auth, db, ...fa, ...fs };
}

export class ErrorAcceso extends Error {
  readonly motivo: MotivoError;
  constructor(motivo: MotivoError) {
    super(motivo);
    this.name = 'ErrorAcceso';
    this.motivo = motivo;
  }
}

/** Traduce los códigos de Firebase a mensajes neutros (no dicen si el correo existe). */
export function motivoDeError(e: unknown): MotivoError {
  if (e instanceof ErrorAcceso) return e.motivo;
  const codigo = (e as { code?: string } | null)?.code ?? '';
  if (
    [
      'auth/invalid-credential',
      'auth/wrong-password',
      'auth/user-not-found',
      'auth/invalid-email',
      'auth/user-disabled',
    ].includes(codigo)
  )
    return 'credenciales';
  if (codigo === 'auth/too-many-requests') return 'demasiadosIntentos';
  if (codigo === 'auth/network-request-failed' || codigo === 'unavailable') return 'sinConexion';
  return 'desconocido';
}

type Cargado = Awaited<ReturnType<typeof cargar>>;

async function leerPerfil(f: Cargado, uid: string): Promise<Perfil | null> {
  const snap = await f.getDoc(f.doc(f.db, 'users', uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid,
    rol: d.rol,
    nombre: d.nombre,
    email: d.email,
    activo: d.activo === true,
    ...(typeof d.cursoSlug === 'string' && d.cursoSlug ? { cursoSlug: d.cursoSlug } : {}),
  };
}

/** Escucha la sesión y entrega el estado con el perfil ya leído. Devuelve la función para dejar de escuchar. */
export async function escucharSesion(alCambiar: (s: Sesion) => void): Promise<() => void> {
  const f = await cargar();
  return f.onAuthStateChanged(f.auth, async (usuario) => {
    if (!usuario) return alCambiar({ estado: 'anonimo' });
    alCambiar({ estado: 'cargando' });
    try {
      const perfil = await leerPerfil(f, usuario.uid);
      alCambiar(perfil ? { estado: 'con-perfil', perfil } : { estado: 'sin-perfil', uid: usuario.uid });
    } catch (e) {
      const codigo = (e as { code?: string }).code;
      alCambiar(
        codigo === 'permission-denied'
          ? { estado: 'sin-perfil', uid: usuario.uid }
          : { estado: 'error', uid: usuario.uid },
      );
    }
  });
}

/**
 * Inicia sesión y valida el perfil. Si la cuenta no tiene perfil o está inactiva,
 * cierra la sesión de inmediato y lanza ErrorAcceso.
 */
export async function iniciarSesion(correo: string, contrasena: string): Promise<Perfil> {
  const f = await cargar();
  const { user } = await f.signInWithEmailAndPassword(f.auth, correo.trim(), contrasena);
  let perfil: Perfil | null = null;
  try {
    perfil = await leerPerfil(f, user.uid);
  } catch (e) {
    if ((e as { code?: string }).code !== 'permission-denied') {
      await f.signOut(f.auth);
      throw e;
    }
  }
  if (!perfil) {
    await f.signOut(f.auth);
    throw new ErrorAcceso('sinAcceso');
  }
  if (!perfil.activo) {
    await f.signOut(f.auth);
    throw new ErrorAcceso('inactivo');
  }
  return perfil;
}

export async function cerrarSesion(): Promise<void> {
  const f = await cargar();
  await f.signOut(f.auth);
  limpiarCache();
}

export type MotivoCambio = 'actual' | 'debil' | 'demasiados' | 'conexion';

export class ErrorCambio extends Error {
  readonly motivo: MotivoCambio;
  constructor(motivo: MotivoCambio) {
    super(motivo);
    this.name = 'ErrorCambio';
    this.motivo = motivo;
  }
}

/** Cambia la contraseña tras reautenticar con la actual. Si falla lanza ErrorCambio con el motivo. */
export async function cambiarContrasena(actual: string, nueva: string): Promise<void> {
  const f = await cargar();
  const usuario = f.auth.currentUser;
  if (!usuario?.email) throw new ErrorCambio('conexion');
  try {
    await f.reauthenticateWithCredential(usuario, f.EmailAuthProvider.credential(usuario.email, actual));
    await f.updatePassword(usuario, nueva);
  } catch (e) {
    const codigo = (e as { code?: string }).code ?? '';
    if (['auth/invalid-credential', 'auth/wrong-password'].includes(codigo)) throw new ErrorCambio('actual');
    if (codigo === 'auth/weak-password') throw new ErrorCambio('debil');
    if (codigo === 'auth/too-many-requests') throw new ErrorCambio('demasiados');
    throw new ErrorCambio('conexion');
  }
}

/**
 * Envía el correo para crear una nueva contraseña. Si el correo no existe no se informa
 * (mensaje neutro); solo se propagan los errores de conexión o de demasiados intentos.
 */
export async function recuperarContrasena(correo: string): Promise<void> {
  const f = await cargar();
  try {
    await f.sendPasswordResetEmail(f.auth, correo.trim());
  } catch (e) {
    const codigo = (e as { code?: string }).code;
    if (codigo === 'auth/user-not-found' || codigo === 'auth/invalid-email') return;
    throw e;
  }
}
