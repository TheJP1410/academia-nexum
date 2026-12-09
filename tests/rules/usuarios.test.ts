import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

// Fase 5: users/{uid} (docs/04_reglas_de_seguridad.md §3, casos S-07 y S-14).
let env: RulesTestEnvironment;

const CREADO = Timestamp.fromDate(new Date('2026-12-01T12:00:00-05:00'));

function perfil(rol: 'alumno' | 'admin', uid: string, activo = true) {
  return {
    rol,
    nombre: `Usuario demo ${uid}`,
    email: `${uid}@ejemplo.test`,
    activo,
    creadoEn: CREADO,
    ...(rol === 'alumno' ? { alumnoId: uid } : {}),
  };
}

/** Perfil nuevo tal como lo escribiría el admin (creadoEn con la hora del servidor). */
function perfilNuevo(uid: string) {
  return { ...perfil('alumno', uid), creadoEn: serverTimestamp() };
}

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules-usuarios',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/admin-demo'), perfil('admin', 'admin-demo'));
    await setDoc(doc(db, 'users/alumno-a'), perfil('alumno', 'alumno-a'));
    await setDoc(doc(db, 'users/alumno-b'), perfil('alumno', 'alumno-b'));
    await setDoc(doc(db, 'users/alumno-inactivo'), perfil('alumno', 'alumno-inactivo', false));
  });
});

afterAll(async () => {
  await env?.cleanup();
});

const como = (uid: string) => env.authenticatedContext(uid).firestore() as unknown as Firestore;
const anonimo = () => env.unauthenticatedContext().firestore() as unknown as Firestore;

describe('users: lectura', () => {
  it('cada alumno lee su propio perfil', async () => {
    await assertSucceeds(getDoc(doc(como('alumno-a'), 'users/alumno-a')));
  });

  it('un alumno no lee el perfil de otro', async () => {
    await assertFails(getDoc(doc(como('alumno-a'), 'users/alumno-b')));
  });

  it('un alumno no lista users', async () => {
    await assertFails(getDocs(collection(como('alumno-a'), 'users')));
  });

  it('un anónimo no lee perfiles', async () => {
    await assertFails(getDoc(doc(anonimo(), 'users/alumno-a')));
  });

  it('un alumno inactivo todavía lee su perfil (la app le muestra que su acceso está suspendido)', async () => {
    await assertSucceeds(getDoc(doc(como('alumno-inactivo'), 'users/alumno-inactivo')));
  });

  it('el admin lee y lista users', async () => {
    await assertSucceeds(getDoc(doc(como('admin-demo'), 'users/alumno-a')));
    await assertSucceeds(getDocs(collection(como('admin-demo'), 'users')));
  });
});

describe('users: escritura', () => {
  it('S-07: un alumno no se cambia el rol a admin', async () => {
    await assertFails(updateDoc(doc(como('alumno-a'), 'users/alumno-a'), { rol: 'admin' }));
  });

  it('un alumno inactivo no se reactiva', async () => {
    await assertFails(updateDoc(doc(como('alumno-inactivo'), 'users/alumno-inactivo'), { activo: true }));
  });

  it('un usuario nuevo no crea su propio perfil', async () => {
    await assertFails(setDoc(doc(como('nuevo'), 'users/nuevo'), perfilNuevo('nuevo')));
  });

  it('un alumno no borra su perfil', async () => {
    await assertFails(deleteDoc(doc(como('alumno-a'), 'users/alumno-a')));
  });

  it('el admin crea un perfil válido de alumno', async () => {
    await assertSucceeds(setDoc(doc(como('admin-demo'), 'users/nuevo'), perfilNuevo('nuevo')));
  });

  it('el admin no crea perfiles con campos extra, rol inválido o alumnoId ajeno', async () => {
    const db = como('admin-demo');
    const base = perfilNuevo('nuevo');
    await assertFails(setDoc(doc(db, 'users/nuevo'), { ...base, extra: 1 }));
    await assertFails(setDoc(doc(db, 'users/nuevo'), { ...base, rol: 'docente' }));
    await assertFails(setDoc(doc(db, 'users/nuevo'), { ...base, alumnoId: 'alumno-a' }));
  });

  it('el admin desactiva a un alumno y cambia roles ajenos', async () => {
    const db = como('admin-demo');
    await assertSucceeds(updateDoc(doc(db, 'users/alumno-a'), { activo: false }));
    await assertSucceeds(updateDoc(doc(db, 'users/alumno-b'), { rol: 'admin' }));
  });

  it('el admin no se quita su propio rol ni se desactiva ni se borra', async () => {
    const db = como('admin-demo');
    await assertFails(updateDoc(doc(db, 'users/admin-demo'), { rol: 'alumno' }));
    await assertFails(updateDoc(doc(db, 'users/admin-demo'), { activo: false }));
    await assertFails(deleteDoc(doc(db, 'users/admin-demo')));
  });

  it('el admin no cambia la fecha de creación', async () => {
    await assertFails(updateDoc(doc(como('admin-demo'), 'users/alumno-a'), { creadoEn: serverTimestamp() }));
  });
});

describe('S-14: alumno inactivo', () => {
  it('no lee clases (la colección se abre en la Fase 6; este caso debe seguir en verde)', async () => {
    await assertFails(getDocs(collection(como('alumno-inactivo'), 'clases')));
  });
});
