import { defineConfig } from 'vitest/config';

// Tests de reglas de Firestore. Se ejecutan con el emulador:
//   npm run test:rules
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/rules/**/*.test.ts'],
    testTimeout: 20000,
    fileParallelism: false,
  },
});
