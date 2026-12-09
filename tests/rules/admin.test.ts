import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  addDoc,
  collection,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  doc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

// Fase 7: escrituras del admin, validadas (docs/04_reglas_de_seguridad.md, S-17 y S-20).
let env: RulesTestEnvironment;
const ahora = Date.now();
const ts = (ms = ahora) => Timestamp.fromMillis(ms);

const solicitud = {
  alumno: {
    nombres: 'Alumno',
    apellidos: 'Demo',
    dni: '12345678',
    fechaNacimiento: ts(Date.parse('2009-05-20T17:00:00Z')),
    colegio: 'Colegio Demo',
    grado: '5sec',
    correo: 'alumno@ejemplo.test',
  },
  apoderado: {
    nombre: 'Apoderado Demo',
    parentesco: 'madre',
    dni: '87654321',
    celular: '912345678',
    correo: 'apo@ejemplo.test',
  },
  turno: 'manana',
  universidadObjetivo: 'UNI',
  aceptaPrivacidad: true,
  versionPrivacidad: 'v1',
  estado: 'pendiente',
  creadoEn: ts(),
};

function ficha(uid: string) {
  const { correo, ...a } = solicitud.alumno;
  return {
    ...a,
    correo,
    universidadObjetivo: 'UNI',
    turno: 'manana',
    apoderado: solicitud.apoderado,
    estado: 'activo',
    uid,
    cicloId: 'verano-2027',
    solicitudId: 'sol1',
    creadoEn: serverTimestamp(),
  };
}

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules-admin',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    const base = { nombre: 'Demo', email: 'demo@ejemplo.test', activo: true, creadoEn: ts() };
    await setDoc(doc(db, 'users/admin'), { ...base, rol: 'admin' });
    await setDoc(doc(db, 'users/a'), { ...base, rol: 'alumno', alumnoId: 'a' });
    await setDoc(doc(db, 'solicitudesMatricula/sol1'), solicitud);
    await setDoc(doc(db, 'reclamaciones/2027-000001'), { estado: 'pendiente', detalle: 'x' });
    await setDoc(doc(db, 'mensajesContacto/m1'), { nombre: 'X', atendido: false, mensaje: 'Hola' });
    await setDoc(doc(db, 'intentos/sim_a'), {
      simulacroId: 'sim',
      alumnoId: 'a',
      respuestas: [1, 2],
      iniciadoEn: ts(),
      enviadoEn: ts(),
      corregido: false,
    });
  });
});

afterAll(async () => {
  await env?.cleanup();
});

const como = (uid: string) => env.authenticatedContext(uid).firestore() as unknown as Firestore;

describe('matrículas', () => {
  it('S-20: el admin aprueba: crea users + alumnos y marca la solicitud en un lote', async () => {
    const db = como('admin');
    const lote = writeBatch(db);
    lote.set(doc(db, 'users/nuevo'), {
      rol: 'alumno',
      nombre: 'Alumno Demo',
      email: 'alumno@ejemplo.test',
      activo: true,
      alumnoId: 'nuevo',
      creadoEn: serverTimestamp(),
    });
    lote.set(doc(db, 'alumnos/nuevo'), ficha('nuevo'));
    lote.update(doc(db, 'solicitudesMatricula/sol1'), {
      estado: 'aprobada',
      revisadoPor: 'admin',
      revisadoEn: serverTimestamp(),
    });
    await assertSucceeds(lote.commit());
  });

  it('rechazar exige motivo; no se pueden cambiar los datos de la solicitud', async () => {
    const ref = doc(como('admin'), 'solicitudesMatricula/sol1');
    const base = { revisadoPor: 'admin', revisadoEn: serverTimestamp() };
    await assertFails(updateDoc(ref, { ...base, estado: 'rechazada' }));
    await assertFails(updateDoc(ref, { ...base, estado: 'aprobada', turno: 'tarde' }));
    await assertFails(updateDoc(ref, { ...base, estado: 'aprobada', revisadoPor: 'otro' }));
    await assertSucceeds(updateDoc(ref, { ...base, estado: 'rechazada', motivoRechazo: 'Datos incompletos' }));
  });

  it('el correo del alumno es opcional en la solicitud pública (Q-11)', async () => {
    const db = env.unauthenticatedContext().firestore() as unknown as Firestore;
    const nueva = { ...solicitud, creadoEn: serverTimestamp() };
    await assertSucceeds(addDoc(collection(db, 'solicitudesMatricula'), nueva));
    await assertFails(
      addDoc(collection(db, 'solicitudesMatricula'), {
        ...nueva,
        alumno: { ...solicitud.alumno, correo: 'no-es-correo' },
      }),
    );
  });

  it('la ficha del alumno se valida (uid igual al id del documento)', async () => {
    await assertFails(setDoc(doc(como('admin'), 'alumnos/otro'), ficha('nuevo')));
    await assertFails(setDoc(doc(como('admin'), 'alumnos/nuevo'), { ...ficha('nuevo'), dni: '123' }));
    // El apoderado también se valida: celular de 9 dígitos que empieza en 9, DNI y correo.
    const apo = solicitud.apoderado;
    await assertSucceeds(setDoc(doc(como('admin'), 'alumnos/nuevo'), ficha('nuevo')));
    await assertFails(
      setDoc(doc(como('admin'), 'alumnos/nuevo'), { ...ficha('nuevo'), apoderado: { ...apo, celular: '12345' } }),
    );
    await assertFails(
      setDoc(doc(como('admin'), 'alumnos/nuevo'), { ...ficha('nuevo'), apoderado: { ...apo, dni: '1' } }),
    );
    await assertFails(
      setDoc(doc(como('admin'), 'alumnos/nuevo'), { ...ficha('nuevo'), apoderado: { ...apo, parentesco: 'tio' } }),
    );
  });
});

describe('contenido validado', () => {
  const clase = {
    cicloId: 'c',
    cursoSlug: 'algebra',
    semana: 1,
    titulo: 'Clase demo',
    fecha: ts(),
    youtubeId: 'dQw4w9WgXcQ',
  };

  it('clases: youtubeId de 11 caracteres y curso válido', async () => {
    const db = como('admin');
    await assertSucceeds(setDoc(doc(db, 'clases/c1'), clase));
    await assertFails(setDoc(doc(db, 'clases/c2'), { ...clase, youtubeId: 'https://youtu.be/x' }));
    await assertFails(setDoc(doc(db, 'clases/c3'), { ...clase, cursoSlug: 'fisica' }));
  });

  it('material: solo enlaces de Google Drive', async () => {
    const m = { cicloId: 'c', cursoSlug: 'algebra', semana: 1, tipo: 'separata', titulo: 'Separata' };
    await assertSucceeds(
      setDoc(doc(como('admin'), 'materiales/m1'), { ...m, driveUrl: 'https://drive.google.com/file/d/x/view' }),
    );
    await assertFails(setDoc(doc(como('admin'), 'materiales/m2'), { ...m, driveUrl: 'https://evil.example/x' }));
  });

  it('clases en vivo: solo enlaces de Google Meet', async () => {
    const c = { cicloId: 'c', cursoSlug: 'algebra', turno: 'manana', fechaHora: ts() };
    await assertSucceeds(
      setDoc(doc(como('admin'), 'clasesEnVivo/v1'), { ...c, enlace: 'https://meet.google.com/abc-defg-hij' }),
    );
    await assertFails(setDoc(doc(como('admin'), 'clasesEnVivo/v2'), { ...c, enlace: 'https://zoom.us/j/1' }));
  });

  it('notas entre 0 y 20', async () => {
    const n = { alumnoId: 'a', cicloId: 'c', cursoSlug: 'algebra', evaluacion: 'Práctica 1', fecha: ts() };
    await assertSucceeds(setDoc(doc(como('admin'), 'notas/n1'), { ...n, nota: 15.5 }));
    await assertFails(setDoc(doc(como('admin'), 'notas/n2'), { ...n, nota: 21 }));
  });

  it('docente: no se publica sin autorización (Q-08)', async () => {
    const d = { nombre: 'Docente Demo', cursoSlug: 'algebra', formacion: '', autorizacionPublicacion: false };
    await assertSucceeds(setDoc(doc(como('admin'), 'docentes/d1'), { ...d, publicado: false }));
    await assertFails(setDoc(doc(como('admin'), 'docentes/d2'), { ...d, publicado: true }));
    await assertSucceeds(
      setDoc(doc(como('admin'), 'docentes/d3'), { ...d, publicado: false, fotoUrl: 'https://x.test/f.jpg' }),
    );
    await assertFails(
      setDoc(doc(como('admin'), 'docentes/d4'), { ...d, publicado: false, fotoUrl: 'javascript:alert(1)' }),
    );
  });

  it('banco: 5 alternativas y respuesta de 0 a 4', async () => {
    const p = {
      cursoSlug: 'algebra',
      tema: 'T',
      dificultad: 'basica',
      enunciado: 'E',
      alternativas: ['1', '2', '3', '4', '5'],
      solucion: '',
    };
    await assertSucceeds(setDoc(doc(como('admin'), 'bancoPreguntas/p1'), { ...p, respuesta: 4 }));
    await assertFails(setDoc(doc(como('admin'), 'bancoPreguntas/p2'), { ...p, respuesta: 5 }));
    await assertFails(setDoc(doc(como('admin'), 'bancoPreguntas/p3'), { ...p, respuesta: 1, alternativas: ['1'] }));
  });

  it('configuración: general y privada; nada más', async () => {
    const db = como('admin');
    await assertSucceeds(setDoc(doc(db, 'configuracion/general'), { cicloActivoId: 'verano-2027' }));
    await assertSucceeds(setDoc(doc(db, 'configuracion/privada'), { cuentas: [{ etiqueta: 'Demo', valor: '000' }] }));
    await assertFails(setDoc(doc(db, 'configuracion/otra'), { x: 1 }));
  });

  it('el alumno no escribe nada del panel', async () => {
    const db = como('a');
    await assertFails(setDoc(doc(db, 'clases/c9'), clase));
    await assertFails(setDoc(doc(db, 'configuracion/privada'), { cuentas: [] }));
    await assertFails(updateDoc(doc(db, 'solicitudesMatricula/sol1'), { estado: 'aprobada' }));
  });
});

describe('simulacros y corrección', () => {
  it('al corregir solo se agrega el resultado; las respuestas no cambian', async () => {
    const ref = doc(como('admin'), 'intentos/sim_a');
    await assertFails(updateDoc(ref, { corregido: true, puntaje: 15, respuestas: [1, 1] }));
    await assertFails(updateDoc(ref, { corregido: true, puntaje: 25 }));
    await assertSucceeds(updateDoc(ref, { corregido: true, puntaje: 15, puesto: 1, aciertosPorCurso: { algebra: 1 } }));
  });

  it('el ranking se guarda con la hora del servidor', async () => {
    const db = como('admin');
    await assertSucceeds(setDoc(doc(db, 'ranking/c'), { actualizadoEn: serverTimestamp(), lista: [] }));
    await assertFails(setDoc(doc(db, 'ranking/c'), { actualizadoEn: ts(0), lista: [] }));
  });
});

describe('reclamaciones y mensajes', () => {
  it('S-17: ni el admin borra una reclamación; sí la responde', async () => {
    const ref = doc(como('admin'), 'reclamaciones/2027-000001');
    await assertFails(deleteDoc(ref));
    await assertFails(updateDoc(ref, { detalle: 'cambiado' }));
    await assertSucceeds(
      updateDoc(ref, {
        estado: 'respondido',
        respuesta: 'Respuesta demo',
        respondidoEn: serverTimestamp(),
        respondidoPor: 'admin',
      }),
    );
  });

  it('un mensaje de contacto solo cambia "atendido"', async () => {
    const ref = doc(como('admin'), 'mensajesContacto/m1');
    await assertFails(updateDoc(ref, { atendido: true, mensaje: 'otro' }));
    await assertSucceeds(updateDoc(ref, { atendido: true }));
  });
});

describe('contenido público', () => {
  it('S-18: nadie fuera del admin lee un docente o una noticia sin publicar', async () => {
    await env.withSecurityRulesDisabled(async (ctx) => {
      const db = ctx.firestore();
      const d = { nombre: 'D', cursoSlug: 'algebra', formacion: '' };
      await setDoc(doc(db, 'docentes/pub'), { ...d, publicado: true, autorizacionPublicacion: true });
      await setDoc(doc(db, 'docentes/oculto'), { ...d, publicado: false, autorizacionPublicacion: true });
      await setDoc(doc(db, 'docentes/sinAut'), { ...d, publicado: true, autorizacionPublicacion: false });
      const n = { titulo: 'T', resumen: 'R', contenido: 'C', fecha: ts() };
      await setDoc(doc(db, 'noticias/pub'), { ...n, publicada: true });
      await setDoc(doc(db, 'noticias/borrador'), { ...n, publicada: false });
    });
    const anon = env.unauthenticatedContext().firestore() as unknown as Firestore;
    for (const db of [anon, como('a')]) {
      await assertSucceeds(getDoc(doc(db, 'docentes/pub')));
      await assertFails(getDoc(doc(db, 'docentes/oculto')));
      await assertFails(getDoc(doc(db, 'docentes/sinAut')));
      await assertSucceeds(getDoc(doc(db, 'noticias/pub')));
      await assertFails(getDoc(doc(db, 'noticias/borrador')));
      // Una consulta sin filtro incluiría borradores: se deniega.
      await assertFails(getDocs(collection(db, 'noticias')));
      await assertSucceeds(getDocs(query(collection(db, 'noticias'), where('publicada', '==', true))));
    }
    await assertSucceeds(getDoc(doc(como('admin'), 'noticias/borrador')));
  });
});
