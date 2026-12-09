// @vitest-environment node
import { describe, expect, it } from 'vitest';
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
    expect(USUARIOS_DEMO.filter((u) => u.rol === 'alumno')).toHaveLength(3);
    expect(USUARIOS_DEMO.filter((u) => !u.activo)).toHaveLength(1);
    expect(USUARIOS_DEMO.every((u) => u.email.endsWith('@ejemplo.test') && /Demo/.test(u.nombre))).toBe(true);
  });

  it('el documento users sigue el modelo (alumnoId = uid solo en alumnos)', () => {
    const [admin, alumno] = USUARIOS_DEMO;
    expect(Object.keys(documentoUsuario(admin, 'x').fields).sort()).toEqual([
      'activo',
      'creadoEn',
      'email',
      'nombre',
      'rol',
    ]);
    expect(documentoUsuario(alumno, 'x').fields.alumnoId).toEqual({ stringValue: alumno.uid });
  });
});
