import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Firestore,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

// Fase 6: lecturas de la intranet y envío de intentos (docs/04_reglas_de_seguridad.md §2, §3 y §5).
let env: RulesTestEnvironment;

const HORA = 3600_000;
const ts = (ms: number) => Timestamp.fromMillis(ms);
const ahora = Date.now();
const PREGUNTAS = [
  { enunciado: '1 + 1', alternativas: ['1', '2', '3', '4', '5'], cursoSlug: 'aritmetica' },
  { enunciado: '2 + 2', alternativas: ['1', '2', '3', '4', '5'], cursoSlug: 'aritmetica' },
];

function usuario(rol: 'alumno' | 'admin', activo = true) {
  return { rol, nombre: 'Usuario Demo', email: 'demo@ejemplo.test', activo, creadoEn: ts(ahora) };
}

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules-intranet',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    const poner = (ruta: string, datos: Record<string, unknown>) => setDoc(doc(db, ruta), datos);
    await poner('users/admin', usuario('admin'));
    await poner('users/a', usuario('alumno'));
    await poner('users/b', usuario('alumno'));
    await poner('users/inactivo', usuario('alumno', false));
    await poner('alumnos/a', { nombres: 'Alumno', apellidos: 'Demo A' });
    await poner('alumnos/b', { nombres: 'Alumno', apellidos: 'Demo B' });
    await poner('cursos/algebra', { nombre: 'Álgebra' });
    await poner('configuracion/general', { cicloActivoId: 'demo' });
    await poner('configuracion/privada', { cuentas: [{ etiqueta: 'Demo', valor: '000' }] });
    await poner('clases/c1', { cursoSlug: 'algebra', youtubeId: 'aaaaaaaaaaa' });
    await poner('notas/na', { alumnoId: 'a', nota: 15 });
    await poner('notas/nb', { alumnoId: 'b', nota: 12 });
    await poner('pagos/pa', { alumnoId: 'a', monto: 200 });
    const sim = { titulo: 'Simulacro demo', preguntas: PREGUNTAS, duracionMin: 60 };
    await poner('simulacros/abierto', {
      ...sim,
      publicado: true,
      resultadosPublicados: false,
      disponibleDesde: ts(ahora - HORA),
      disponibleHasta: ts(ahora + HORA),
    });
    await poner('simulacros/cerrado', {
      ...sim,
      publicado: true,
      resultadosPublicados: true,
      disponibleDesde: ts(ahora - 48 * HORA),
      disponibleHasta: ts(ahora - 24 * HORA),
    });
    await poner('simulacros/borrador', {
      ...sim,
      publicado: false,
      resultadosPublicados: false,
      disponibleDesde: ts(ahora - HORA),
      disponibleHasta: ts(ahora + HORA),
    });
    await poner('simulacrosClaves/abierto', { respuestas: [1, 3] });
    await poner('solucionarios/abierto', { respuestas: [1, 3] });
    await poner('solucionarios/cerrado', { respuestas: [1, 3] });
    await poner('comunicados/visible', { titulo: 'Hola', visibleDesde: ts(ahora - HORA) });
    await poner('comunicados/programado', { titulo: 'Luego', visibleDesde: ts(ahora + 24 * HORA) });
  });
});

afterAll(async () => {
  await env?.cleanup();
});

const como = (uid: string) => env.authenticatedContext(uid).firestore() as unknown as Firestore;
const anonimo = () => env.unauthenticatedContext().firestore() as unknown as Firestore;

function intento(simulacroId: string, alumnoId = 'a') {
  return {
    simulacroId,
    alumnoId,
    respuestas: [1, null],
    iniciadoEn: ts(ahora - 10 * 60_000),
    enviadoEn: serverTimestamp(),
    corregido: false,
  };
}

describe('datos del alumno', () => {
  it('cada alumno lee su ficha; S-05: no la de otro', async () => {
    await assertSucceeds(getDoc(doc(como('a'), 'alumnos/a')));
    await assertFails(getDoc(doc(como('a'), 'alumnos/b')));
    await assertFails(getDocs(collection(como('a'), 'alumnos')));
  });

  it('S-06: el alumno lista sus notas solo filtrando por su uid', async () => {
    const db = como('a');
    await assertSucceeds(getDocs(query(collection(db, 'notas'), where('alumnoId', '==', 'a'))));
    await assertFails(getDocs(collection(db, 'notas')));
    await assertFails(getDocs(query(collection(db, 'notas'), where('alumnoId', '==', 'b'))));
    await assertFails(getDoc(doc(db, 'notas/nb')));
  });

  it('S-12: el alumno no modifica su nota ni su pago', async () => {
    await assertFails(updateDoc(doc(como('a'), 'notas/na'), { nota: 20 }));
    await assertFails(updateDoc(doc(como('a'), 'pagos/pa'), { monto: 0 }));
  });
});

describe('contenido de la intranet', () => {
  it('el alumno activo lee clases; S-14: el inactivo y el anónimo no', async () => {
    await assertSucceeds(getDocs(collection(como('a'), 'clases')));
    await assertFails(getDocs(collection(como('inactivo'), 'clases')));
    await assertFails(getDocs(collection(anonimo(), 'clases')));
  });

  it('configuracion/privada (cuentas de pago): solo alumno activo y admin', async () => {
    await assertSucceeds(getDoc(doc(anonimo(), 'configuracion/general')));
    await assertFails(getDoc(doc(anonimo(), 'configuracion/privada')));
    await assertFails(getDoc(doc(como('inactivo'), 'configuracion/privada')));
    await assertSucceeds(getDoc(doc(como('a'), 'configuracion/privada')));
    await assertSucceeds(getDoc(doc(como('admin'), 'configuracion/privada')));
    await assertFails(setDoc(doc(como('a'), 'configuracion/privada'), { cuentas: [] }));
  });

  it('los cursos son públicos', async () => {
    await assertSucceeds(getDoc(doc(anonimo(), 'cursos/algebra')));
  });

  it('el alumno no escribe contenido', async () => {
    await assertFails(setDoc(doc(como('a'), 'clases/c2'), { cursoSlug: 'algebra' }));
  });
});

describe('simulacros', () => {
  it('el alumno ve los publicados y no los borradores', async () => {
    const db = como('a');
    await assertSucceeds(getDocs(query(collection(db, 'simulacros'), where('publicado', '==', true))));
    await assertFails(getDoc(doc(db, 'simulacros/borrador')));
    await assertFails(getDocs(collection(db, 'simulacros')));
  });

  it('S-08: el alumno no lee las claves', async () => {
    await assertFails(getDoc(doc(como('a'), 'simulacrosClaves/abierto')));
  });

  it('S-13: el solucionario solo se lee con resultados publicados', async () => {
    await assertFails(getDoc(doc(como('a'), 'solucionarios/abierto')));
    await assertSucceeds(getDoc(doc(como('a'), 'solucionarios/cerrado')));
  });

  it('S-09: el alumno envía su intento dentro de la ventana y luego lo lee', async () => {
    const db = como('a');
    await assertSucceeds(setDoc(doc(db, 'intentos/abierto_a'), intento('abierto')));
    await assertSucceeds(getDoc(doc(db, 'intentos/abierto_a')));
  });

  it('S-10: no hay segundo envío, ni cambios, ni puntaje propio', async () => {
    const db = como('a');
    await assertSucceeds(setDoc(doc(db, 'intentos/abierto_a'), intento('abierto')));
    await assertFails(setDoc(doc(db, 'intentos/abierto_a'), intento('abierto')));
    await assertFails(updateDoc(doc(db, 'intentos/abierto_a'), { respuestas: [1, 3] }));
    await assertFails(setDoc(doc(db, 'intentos/abierto_b2'), { ...intento('abierto'), puntaje: 20 }));
  });

  it('S-11: no envía un intento a nombre de otro alumno', async () => {
    await assertFails(setDoc(doc(como('a'), 'intentos/abierto_b'), intento('abierto', 'b')));
    await assertFails(setDoc(doc(como('a'), 'intentos/abierto_a'), intento('abierto', 'b')));
  });

  it('no envía fuera de la ventana, a un borrador ni con un número de respuestas distinto', async () => {
    const db = como('a');
    await assertFails(setDoc(doc(db, 'intentos/cerrado_a'), intento('cerrado')));
    await assertFails(setDoc(doc(db, 'intentos/borrador_a'), intento('borrador')));
    await assertFails(setDoc(doc(db, 'intentos/abierto_a'), { ...intento('abierto'), respuestas: [1] }));
  });

  it('el alumno comprueba que aún no rindió (intento inexistente)', async () => {
    await assertSucceeds(getDoc(doc(como('a'), 'intentos/abierto_a')));
    await assertFails(getDoc(doc(como('inactivo'), 'intentos/abierto_inactivo')));
  });

  it('el alumno no lee el intento de otro', async () => {
    await assertSucceeds(setDoc(doc(como('b'), 'intentos/abierto_b'), intento('abierto', 'b')));
    await assertFails(getDoc(doc(como('a'), 'intentos/abierto_b')));
  });
});

describe('comunicados', () => {
  it('el alumno ve los ya visibles y no los programados', async () => {
    const db = como('a');
    const limite = ts(ahora - 60_000);
    await assertSucceeds(getDocs(query(collection(db, 'comunicados'), where('visibleDesde', '<=', limite))));
    await assertFails(getDoc(doc(db, 'comunicados/programado')));
    await assertFails(getDocs(collection(db, 'comunicados')));
  });
});

describe('admin', () => {
  it('lee todo lo de la intranet, incluidas las claves', async () => {
    const db = como('admin');
    await assertSucceeds(getDoc(doc(db, 'simulacrosClaves/abierto')));
    await assertSucceeds(getDocs(collection(db, 'notas')));
    await assertSucceeds(getDocs(collection(db, 'alumnos')));
  });
});
