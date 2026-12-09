import { readFileSync } from 'node:fs';
import { assertFails, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { afterAll, beforeAll, describe, it } from 'vitest';

// Lo que no está listado en firestore.rules se deniega (S-19).
let env: RulesTestEnvironment;

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-nexum-rules',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

afterAll(async () => {
  await env?.cleanup();
});

describe('colecciones aún cerradas', () => {
  it('un usuario autenticado no lee ni escribe users (se abre en la Fase 5)', async () => {
    const db = env.authenticatedContext('alumno-demo').firestore();
    await assertFails(getDoc(doc(db, 'users/alumno-demo')));
    await assertFails(setDoc(doc(db, 'users/alumno-demo'), { rol: 'admin' }));
  });
});
