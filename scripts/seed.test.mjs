// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { aValor, datosDemo } from './datos-demo.mjs';
import { documentoUsuario, errorDeEntorno, USUARIOS_DEMO } from './seed.mjs';

const local = { FIRESTORE_EMULATOR_HOST: '127.0.0.1:8080', FIREBASE_AUTH_EMULATOR_HOST: '127.0.0.1:9099' };

describe('seed: solo emulador', () => {
  it('falla sin FIRESTORE_EMULATOR_HOST o sin el emulador de Auth', () => {
    expect(errorDeEntorno({})).toMatch('FIRESTORE_EMULATOR_HOST');
    expect(errorDeEntorno({ FIRESTORE_EMULATOR_HOST: '127.0.0.1:8080' })).toMatch('FIREBASE_AUTH_EMULATOR_HOST');
  });

  it('falla con hosts remotos o credenciales de producción', () => {
    expect(errorDeEntorno({ ...local, FIRESTORE_EMULATOR_HOST: 'firestore.googleapis.com:443' })).toMatch('local');
    expect(errorDeEntorno({ ...local, GOOGLE_APPLICATION_CREDENTIALS: 'cuenta.json' })).toMatch('credenciales');
  });

  it('acepta los emuladores locales', () => {
    expect(errorDeEntorno(local)).toBeNull();
    expect(
      errorDeEntorno({ FIRESTORE_EMULATOR_HOST: 'localhost:8080', FIREBASE_AUTH_EMULATOR_HOST: 'localhost:9099' }),
    ).toBeNull();
  });
});

describe('seed: datos demo', () => {
  it('1 admin y 3 alumnos, uno inactivo, con correos @ejemplo.test', () => {
    expect(USUARIOS_DEMO.filter((u) => u.rol === 'admin')).toHaveLength(1);
    expect(USUARIOS_DEMO.filter((u) => u.rol === 'docente' && u.cursoSlug)).toHaveLength(1);
    expect(USUARIOS_DEMO.filter((u) => u.rol === 'alumno')).toHaveLength(3);
    expect(USUARIOS_DEMO.filter((u) => !u.activo)).toHaveLength(1);
    expect(USUARIOS_DEMO.every((u) => u.email.endsWith('@ejemplo.test') && /Demo/.test(u.nombre))).toBe(true);
  });

  it('el documento users sigue el modelo (alumnoId = uid solo en alumnos)', () => {
    const admin = USUARIOS_DEMO.find((u) => u.rol === 'admin');
    const alumno = USUARIOS_DEMO.find((u) => u.rol === 'alumno');
    const docente = USUARIOS_DEMO.find((u) => u.rol === 'docente');
    expect(Object.keys(documentoUsuario(admin, 'x').fields).sort()).toEqual([
      'activo',
      'creadoEn',
      'email',
      'nombre',
      'rol',
    ]);
    expect(documentoUsuario(alumno, 'x').fields.alumnoId).toEqual({ stringValue: alumno.uid });
    expect(documentoUsuario(docente, 'x').fields.cursoSlug).toEqual({ stringValue: 'algebra' });
    expect(documentoUsuario(docente, 'x').fields.alumnoId).toBeUndefined();
  });
});

describe('seed: contenido demo de la intranet', () => {
  const docs = datosDemo(new Date('2027-01-20T15:00:00Z'));
  const de = (col) =>
    Object.entries(docs)
      .filter(([k]) => k.startsWith(`${col}/`))
      .map(([, v]) => v);

  it('los enlaces respetan el formato del modelo (YouTube de 11 caracteres, Drive)', () => {
    expect(de('clases').every((c) => /^[A-Za-z0-9_-]{11}$/.test(c.youtubeId))).toBe(true);
    expect(de('materiales').every((m) => m.driveUrl.startsWith('https://drive.google.com/'))).toBe(true);
  });

  it('los simulacros no llevan respuestas; las claves van aparte', () => {
    for (const s of de('simulacros'))
      for (const p of s.preguntas) expect(Object.keys(p).sort()).toEqual(['alternativas', 'cursoSlug', 'enunciado']);
    expect(docs['simulacrosClaves/sim-2'].respuestas).toHaveLength(docs['simulacros/sim-2'].preguntas.length);
    expect(docs['solucionarios/sim-2']).toBeUndefined();
  });

  it('cuotas de S/ 200 y S/ 300 (Q-02) y notas entre 0 y 20', () => {
    expect([...new Set(de('pagos').map((p) => p.monto))].sort()).toEqual([200, 300]);
    expect(de('notas').every((n) => n.nota >= 0 && n.nota <= 20)).toBe(true);
  });

  it('aValor convierte fechas, listas y nulos al formato REST', () => {
    expect(aValor(new Date(0))).toEqual({ timestampValue: '1970-01-01T00:00:00.000Z' });
    expect(aValor([1, null])).toEqual({ arrayValue: { values: [{ integerValue: '1' }, { nullValue: null }] } });
  });
});
