import type { Grado } from '../schemas/matricula';
import { contrasenaTemporal } from './utiles';
import { fs } from './datos';

/** Solicitud de matrícula tal como la guarda el formulario público (docs/03). */
export interface Solicitud {
  id: string;
  alumno: {
    nombres: string;
    apellidos: string;
    dni: string;
    fechaNacimiento: Date;
    colegio: string;
    grado: Grado;
    correo?: string;
  };
  apoderado: { nombre: string; parentesco: string; dni: string; celular: string; correo: string };
  turno: string;
  universidadObjetivo: string;
  versionPrivacidad: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  creadoEn: Date;
  revisadoEn?: Date;
  motivoRechazo?: string;
}

export type MotivoAlta = 'correoExiste' | 'correoInvalido' | 'sinCiclo' | 'guardar' | 'conexion';

export class ErrorAlta extends Error {
  readonly motivo: MotivoAlta;
  constructor(motivo: MotivoAlta) {
    super(motivo);
    this.name = 'ErrorAlta';
    this.motivo = motivo;
  }
}

type Firestore = Awaited<ReturnType<typeof fs>>;
type Lote = ReturnType<Firestore['writeBatch']>;

/**
 * Crea una cuenta con una instancia secundaria de Firebase (la sesión del admin no cambia), escribe los
 * documentos que arma `llenarLote` en un solo lote y envía el correo para que la persona cree su contraseña.
 * Si el lote falla, la cuenta recién creada se elimina. Lo usan la matrícula (CU-05) y los accesos docentes (T-47).
 */
export async function crearCuenta(
  correo: string,
  llenarLote: (lote: Lote, f: Firestore, uid: string) => void,
): Promise<string> {
  const [{ firebaseConfig, auth, usaEmuladores }, fApp, fAuth, f] = await Promise.all([
    import('../lib/firebase'),
    import('firebase/app'),
    import('firebase/auth'),
    fs(),
  ]);
  const secundaria = fApp.initializeApp(firebaseConfig, `alta-${Date.now()}`);
  const auth2 = fAuth.getAuth(secundaria);
  if (usaEmuladores) fAuth.connectAuthEmulator(auth2, 'http://127.0.0.1:9099', { disableWarnings: true });

  try {
    let cred;
    try {
      cred = await fAuth.createUserWithEmailAndPassword(auth2, correo.trim(), contrasenaTemporal());
    } catch (e) {
      const codigo = (e as { code?: string }).code;
      if (codigo === 'auth/email-already-in-use') throw new ErrorAlta('correoExiste');
      if (codigo === 'auth/invalid-email') throw new ErrorAlta('correoInvalido');
      throw new ErrorAlta('conexion');
    }
    const uid = cred.user.uid;
    const lote = f.writeBatch(f.db);
    llenarLote(lote, f, uid);
    try {
      await lote.commit();
    } catch {
      await fAuth.deleteUser(cred.user).catch(() => undefined);
      throw new ErrorAlta('guardar');
    }
    // El correo de restablecimiento sirve como "crea tu contraseña" (en el emulador aparece en la UI de Auth).
    auth.languageCode = 'es';
    await fAuth.sendPasswordResetEmail(auth, correo.trim()).catch(() => undefined);
    return uid;
  } finally {
    await fAuth.signOut(auth2).catch(() => undefined);
    await fApp.deleteApp(secundaria).catch(() => undefined);
  }
}

/** CU-05: users/{uid} + alumnos/{uid} + listaClase/{uid} (T-47) + la revisión de la solicitud, en un lote. */
export async function aprobarMatricula(
  s: Solicitud,
  correo: string,
  cicloId: string,
  adminUid: string,
): Promise<string> {
  if (!cicloId) throw new ErrorAlta('sinCiclo');
  return crearCuenta(correo, (lote, f, uid) => {
    lote.set(f.doc(f.db, 'users', uid), {
      rol: 'alumno',
      nombre: `${s.alumno.nombres} ${s.alumno.apellidos}`,
      email: correo.trim(),
      activo: true,
      alumnoId: uid,
      creadoEn: f.serverTimestamp(),
    });
    lote.set(f.doc(f.db, 'alumnos', uid), {
      nombres: s.alumno.nombres,
      apellidos: s.alumno.apellidos,
      dni: s.alumno.dni,
      fechaNacimiento: s.alumno.fechaNacimiento,
      colegio: s.alumno.colegio,
      grado: s.alumno.grado,
      correo: correo.trim(),
      universidadObjetivo: s.universidadObjetivo,
      turno: s.turno,
      apoderado: s.apoderado,
      estado: 'activo',
      uid,
      cicloId,
      solicitudId: s.id,
      creadoEn: f.serverTimestamp(),
    });
    lote.set(f.doc(f.db, 'listaClase', uid), {
      nombres: s.alumno.nombres,
      apellidos: s.alumno.apellidos,
      grado: s.alumno.grado,
      activo: true,
    });
    lote.update(f.doc(f.db, 'solicitudesMatricula', s.id), {
      estado: 'aprobada',
      revisadoPor: adminUid,
      revisadoEn: f.serverTimestamp(),
    });
  });
}

export async function rechazarMatricula(id: string, motivo: string, adminUid: string): Promise<void> {
  const f = await fs();
  await f.updateDoc(f.doc(f.db, 'solicitudesMatricula', id), {
    estado: 'rechazada',
    motivoRechazo: motivo.trim(),
    revisadoPor: adminUid,
    revisadoEn: f.serverTimestamp(),
  });
}

/** Reenvía el correo para crear o cambiar la contraseña. */
export async function enviarCorreoContrasena(correo: string): Promise<void> {
  const [{ auth }, fAuth] = await Promise.all([import('../lib/firebase'), import('firebase/auth')]);
  auth.languageCode = 'es';
  await fAuth.sendPasswordResetEmail(auth, correo);
}
