#!/usr/bin/env node
/**
 * Carga datos DEMO en el emulador (nunca en producción). Regla R6.
 * La carga real (1 admin + 3 alumnos demo) se implementa en la Fase 5.
 *
 *   npm run emulators   (en otra terminal)
 *   npm run seed
 */
const host = process.env.FIRESTORE_EMULATOR_HOST ?? '127.0.0.1:8080';

if (process.env.NODE_ENV === 'production' || process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error('✖ seed solo puede ejecutarse contra el emulador. Abortado.');
  process.exit(1);
}

console.log(`seed: emulador esperado en ${host}.`);
console.log('seed: todavía no hay datos demo (se implementan en la Fase 5).');
