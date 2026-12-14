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
  query,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Firestore,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

// T-47: rol docente. Cada docente escribe solo en su curso y ve solo nombre y grado de los alumnos.
let env: RulesTestEnvironment;
const ahora = Date.now();
const ts = (ms = ahora) => Timestamp.fromMillis(ms);

function usuario(rol: string, extra: Record<string, unknown> = {}) {
  return { rol, nombre: 'Usuario Demo', email: 'demo@ejemplo.test', activo: true, creadoEn: ts(), ...extra };
}

const clase = (cursoSlug: string) => ({
  cicloId: 'demo',
  cursoSlug,
  semana: 1,
  titulo: 'Clase demo',
  fecha: ts(),
  youtubeId: 'aaaaaaaaaaa',
});
const material = (cursoSlug: string) => ({
  cicloId: 'demo',
  cursoSlug,
  semana: 1,
  tipo: 'separata',
  titulo: 'Separata demo',
  driveUrl: 'https://drive.google.com/file/d/demo',
});
const nota = (cursoSlug: string, extra: Record<string, unknown> = {}) => ({
  alumnoId: 'a',
  cicloId: 'demo',
  cursoSlug,
  evaluacion: 'Práctica 1',
  nota: 15,
  fecha: ts(),
  ...extra,
});
const asistencia = (extra: Record<string, unknown> = {}) => ({
  alumnoId: 'a',
  cicloId: 'demo',
  fecha: ts(),
  estado: 'presente',
  ...extra,
});

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules-docentes',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    const poner = (ruta: string, d: Record<string, unknown>) => setDoc(doc(db, ruta), d);
    await poner('users/admin', usuario('admin'));
    await poner('users/admin-profe', usuario('admin', { cursoSlug: 'trigonometria' }));
    await poner('users/profe', usuario('docente', { cursoSlug: 'algebra' }));
    await poner('users/profe-inactivo', usuario('docente', { cursoSlug: 'algebra', activo: false }));
    await poner('users/a', usuario('alumno', { alumnoId: 'a' }));
    await poner('alumnos/a', { nombres: 'Alumno', apellidos: 'Demo', dni: '12345678' });
    await poner('listaClase/a', { nombres: 'Alumno', apellidos: 'Demo', grado: '5sec', activo: true });
    await poner('clases/alg', clase('algebra'));
    await poner('clases/geo', clase('geometria'));
    await poner('materiales/alg', material('algebra'));
    await poner('notas/alg', nota('algebra'));
    await poner('notas/sim', nota('algebra', { simulacroId: 's1' }));
    await poner('notas/geo', nota('geometria'));
    await poner('asistencias/general', asistencia());
    await poner('asistencias/alg', asistencia({ cursoSlug: 'algebra' }));
    await poner('noticias/n1', { titulo: 'T', resumen: 'R', contenido: 'C', fecha: ts(), publicada: false });
  });
});

afterAll(async () => {
  await env.cleanup();
});

const como = (uid: string): Firestore => env.authenticatedContext(uid).firestore() as unknown as Firestore;

describe('perfil del docente', () => {
  it('el admin crea un docente con curso; sin curso o con curso inválido, no', async () => {
    const db = como('admin');
    const nuevo = (extra: Record<string, unknown>) => ({ ...usuario('docente'), creadoEn: ts(), ...extra });
    // creadoEn debe ser la hora del servidor: se prueba la forma con update sobre uno existente.
    await assertSucceeds(updateDoc(doc(db, 'users/profe'), { cursoSlug: 'geometria' }));
    await assertFails(setDoc(doc(db, 'users/x'), nuevo({})));
    await assertFails(updateDoc(doc(db, 'users/profe'), { cursoSlug: 'fisica' }));
  });

  it('un alumno no tiene curso de docente', async () => {
    await assertFails(updateDoc(doc(como('admin'), 'users/a'), { cursoSlug: 'algebra' }));
  });

  it('el admin se asigna un curso sin perder su rol', async () => {
    await assertSucceeds(updateDoc(doc(como('admin'), 'users/admin'), { cursoSlug: 'algebra' }));
    await assertFails(updateDoc(doc(como('admin'), 'users/admin'), { rol: 'docente', cursoSlug: 'algebra' }));
  });

  it('el docente lee su perfil pero no lo cambia', async () => {
    const db = como('profe');
    await assertSucceeds(getDoc(doc(db, 'users/profe')));
    await assertFails(updateDoc(doc(db, 'users/profe'), { rol: 'admin' }));
    await assertFails(updateDoc(doc(db, 'users/profe'), { cursoSlug: 'geometria' }));
    await assertFails(getDoc(doc(db, 'users/a')));
  });
});

describe('datos de los alumnos', () => {
  it('el docente lee la lista de clase, pero no la ficha (DNI, apoderado)', async () => {
    const db = como('profe');
    await assertSucceeds(getDocs(collection(db, 'listaClase')));
    await assertFails(getDoc(doc(db, 'alumnos/a')));
    await assertFails(getDocs(collection(db, 'alumnos')));
    await assertFails(setDoc(doc(db, 'listaClase/a'), { nombres: 'X', apellidos: 'Y', grado: '5sec', activo: true }));
  });

  it('el alumno y el docente inactivo no leen la lista de clase', async () => {
    await assertFails(getDocs(collection(como('a'), 'listaClase')));
    await assertFails(getDocs(collection(como('profe-inactivo'), 'listaClase')));
  });

  it('la lista de clase solo guarda nombre, grado y si está activo', async () => {
    const db = como('admin');
    await assertSucceeds(
      setDoc(doc(db, 'listaClase/b'), { nombres: 'B', apellidos: 'C', grado: '1sec', activo: true }),
    );
    await assertFails(
      setDoc(doc(db, 'listaClase/b'), { nombres: 'B', apellidos: 'C', grado: '1sec', activo: true, dni: '12345678' }),
    );
  });

  it('el docente no lee pagos, matrículas ni mensajes', async () => {
    const db = como('profe');
    await assertFails(getDocs(collection(db, 'pagos')));
    await assertFails(getDocs(collection(db, 'solicitudesMatricula')));
    await assertFails(getDocs(collection(db, 'mensajesContacto')));
  });
});

describe('contenido de su curso', () => {
  it('lee las clases de su curso filtrando por curso; no las de otro', async () => {
    const db = como('profe');
    await assertSucceeds(getDocs(query(collection(db, 'clases'), where('cursoSlug', '==', 'algebra'))));
    await assertFails(getDocs(collection(db, 'clases')));
    await assertFails(getDoc(doc(db, 'clases/geo')));
  });

  it('crea, edita y borra clases y material de su curso', async () => {
    const db = como('profe');
    await assertSucceeds(setDoc(doc(db, 'clases/nueva'), clase('algebra')));
    await assertSucceeds(setDoc(doc(db, 'clases/alg'), { ...clase('algebra'), titulo: 'Editada' }));
    await assertSucceeds(deleteDoc(doc(db, 'clases/alg')));
    await assertSucceeds(setDoc(doc(db, 'materiales/nuevo'), material('algebra')));
    await assertSucceeds(deleteDoc(doc(db, 'materiales/alg')));
  });

  it('no escribe en otro curso ni pasa una clase a otro curso', async () => {
    const db = como('profe');
    await assertFails(setDoc(doc(db, 'clases/nueva'), clase('geometria')));
    await assertFails(setDoc(doc(db, 'clases/alg'), clase('geometria')));
    await assertFails(setDoc(doc(db, 'clases/geo'), clase('algebra')));
    await assertFails(deleteDoc(doc(db, 'clases/geo')));
  });

  it('clases en vivo: solo de su curso y con enlace de Meet', async () => {
    const db = como('profe');
    const vivo = (cursoSlug: string, enlace = 'https://meet.google.com/abc-defg-hij') => ({
      cicloId: 'demo',
      cursoSlug,
      turno: 'unico',
      fechaHora: ts(),
      enlace,
    });
    await assertSucceeds(setDoc(doc(db, 'clasesEnVivo/v1'), vivo('algebra')));
    await assertFails(setDoc(doc(db, 'clasesEnVivo/v2'), vivo('geometria')));
    await assertFails(setDoc(doc(db, 'clasesEnVivo/v3'), vivo('algebra', 'https://zoom.us/j/1')));
  });

  it('el docente inactivo no escribe', async () => {
    await assertFails(setDoc(doc(como('profe-inactivo'), 'clases/nueva'), clase('algebra')));
  });

  it('un admin que dicta un curso también entra como docente de ese curso', async () => {
    const db = como('admin-profe');
    await assertSucceeds(getDocs(collection(db, 'listaClase')));
    await assertSucceeds(setDoc(doc(db, 'clases/geo'), clase('geometria')));
  });

  it('el docente no toca lo que es solo del admin', async () => {
    const db = como('profe');
    await assertFails(getDoc(doc(db, 'noticias/n1')));
    await assertFails(setDoc(doc(db, 'cursos/algebra'), { nombre: 'Álgebra' }));
    await assertFails(getDocs(collection(db, 'simulacrosClaves')));
  });
});

describe('notas y asistencia', () => {
  it('pone y borra notas de su curso', async () => {
    const db = como('profe');
    await assertSucceeds(getDocs(query(collection(db, 'notas'), where('cursoSlug', '==', 'algebra'))));
    await assertSucceeds(setDoc(doc(db, 'notas/nueva'), nota('algebra')));
    await assertSucceeds(setDoc(doc(db, 'notas/alg'), nota('algebra', { nota: 18 })));
    await assertSucceeds(deleteDoc(doc(db, 'notas/alg')));
  });

  it('no pone notas de otro curso ni toca las de un simulacro', async () => {
    const db = como('profe');
    await assertFails(getDoc(doc(db, 'notas/geo')));
    await assertFails(setDoc(doc(db, 'notas/otra'), nota('geometria')));
    await assertFails(setDoc(doc(db, 'notas/sim'), nota('algebra', { nota: 5 })));
    await assertFails(setDoc(doc(db, 'notas/otra'), nota('algebra', { simulacroId: 's1' })));
    await assertFails(deleteDoc(doc(db, 'notas/sim')));
    await assertFails(setDoc(doc(db, 'notas/mala'), nota('algebra', { nota: 25 })));
  });

  it('marca asistencia solo con su curso', async () => {
    const db = como('profe');
    await assertSucceeds(
      getDocs(query(collection(db, 'asistencias'), where('fecha', '==', ts()), where('cursoSlug', '==', 'algebra'))),
    );
    await assertSucceeds(setDoc(doc(db, 'asistencias/nueva'), asistencia({ cursoSlug: 'algebra' })));
    await assertSucceeds(deleteDoc(doc(db, 'asistencias/alg')));
    await assertFails(setDoc(doc(db, 'asistencias/sin-curso'), asistencia()));
    await assertFails(setDoc(doc(db, 'asistencias/general'), asistencia({ cursoSlug: 'algebra' })));
    await assertFails(getDoc(doc(db, 'asistencias/general')));
    await assertFails(setDoc(doc(db, 'asistencias/geo'), asistencia({ cursoSlug: 'geometria' })));
  });
});

describe('borrados del admin', () => {
  it('el admin borra clases, material, notas y asistencias', async () => {
    const db = como('admin');
    await assertSucceeds(deleteDoc(doc(db, 'clases/geo')));
    await assertSucceeds(deleteDoc(doc(db, 'materiales/alg')));
    await assertSucceeds(deleteDoc(doc(db, 'notas/geo')));
    await assertSucceeds(deleteDoc(doc(db, 'asistencias/general')));
  });

  it('el admin borra noticias y lo demás que carga en el panel (antes la validación lo impedía)', async () => {
    const db = como('admin');
    for (const ruta of [
      'noticias/n1',
      'eventosCronograma/e',
      'docentes/d',
      'pagos/p',
      'comunicados/c',
      'bancoPreguntas/b',
    ])
      await assertSucceeds(deleteDoc(doc(db, ruta)));
    await assertFails(deleteDoc(doc(como('profe'), 'noticias/n1')));
  });
});
