# NEXUM · Academia virtual de matemáticas

SPA en Vite + React + TypeScript sobre Firebase (plan Spark). Documentación completa en [`docs/`](docs/) y reglas de trabajo en [`CLAUDE.md`](CLAUDE.md).

## Requisitos
Node.js LTS, Git, Java JDK 21 y Firebase CLI (`npm i -g firebase-tools`).

## Primer uso
1. `npm install`
2. Copiar `.env.example` como `.env.local` y completar la config web de Firebase.
3. `npm run emulators` (en una terminal) y `npm run dev` (en otra).

## Scripts
| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (http://localhost:5173) |
| `npm run build` | Compila TypeScript y genera `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm test` | Tests unitarios (Vitest) |
| `npm run test:rules` | Tests de reglas de Firestore con el emulador |
| `npm run check:pendientes` | Falla si quedan datos `PENDIENTE(...)` en `src/` |
| `npm run emulators` | Emuladores de Auth, Firestore y Hosting (UI en http://localhost:4000) |
| `npm run seed` | Datos demo en el emulador (Fase 5) |
