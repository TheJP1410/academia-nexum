import { readFileSync } from 'node:fs';
import { assertFails, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { afterAll, beforeAll, describe, it } from 'vitest';

// Fase 1: las reglas iniciales deniegan todo (docs/04_reglas_de_seguridad.md).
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

describe('reglas iniciales (deniegan todo)', () => {
  it('un anónimo no puede leer ni escribir', async () => {
    const db = env.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'solicitudesMatricula/x')));
    await assertFails(setDoc(doc(db, 'solicitudesMatricula/x'), { a: 1 }));
  });

  it('un usuario autenticado no puede leer ni escribir', async () => {
    const db = env.authenticatedContext('alumno-demo').firestore();
    await assertFails(getDoc(doc(db, 'users/alumno-demo')));
    await assertFails(setDoc(doc(db, 'users/alumno-demo'), { rol: 'admin' }));
  });
});
