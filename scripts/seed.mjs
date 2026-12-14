#!/usr/bin/env node
/**
 * Carga usuarios DEMO en los emuladores de Auth y Firestore. Nunca en producción (R6).
 *
 *   npm run emulators   (en otra terminal)
 *   npm run seed
 *
 * BORRA todo lo que haya en los emuladores y crea 1 admin, 1 docente (T-47), 3 alumnos (uno inactivo) y el contenido
 * de la intranet (scripts/datos-demo.mjs), con datos claramente ficticios (docs/07_plan_de_pruebas.md §3). Las contraseñas demo
 * están abajo y solo sirven en el emulador.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { aCampos, datosDemo, fichaAlumno } from './datos-demo.mjs';

export const CONTRASENA_DEMO = 'demo-nexum-2026';

export const USUARIOS_DEMO = [
  { uid: 'demo-admin', rol: 'admin', nombre: 'Admin Demo', email: 'admin.demo@ejemplo.test', activo: true },
  {
    uid: 'demo-docente',
    rol: 'docente',
    nombre: 'Docente Demo',
    email: 'docente.demo@ejemplo.test',
    activo: true,
    cursoSlug: 'algebra',
  },
  { uid: 'demo-alumno-1', rol: 'alumno', nombre: 'Alumno Demo Uno', email: 'demo1@ejemplo.test', activo: true },
  { uid: 'demo-alumno-2', rol: 'alumno', nombre: 'Alumno Demo Dos', email: 'demo2@ejemplo.test', activo: true },
  {
    uid: 'demo-alumno-3',
    rol: 'alumno',
    nombre: 'Alumno Demo Tres (inactivo)',
    email: 'demo3@ejemplo.test',
    activo: false,
  },
];

const LOCALES = new Set(['127.0.0.1', 'localhost', '[::1]', '::1']);

/** Devuelve el error que impide correr el seed, o null si el entorno apunta solo a emuladores locales. */
export function errorDeEntorno(env) {
  const fs = env.FIRESTORE_EMULATOR_HOST;
  const auth = env.FIREBASE_AUTH_EMULATOR_HOST;
  if (!fs) return 'Falta FIRESTORE_EMULATOR_HOST: el seed solo corre contra el emulador.';
  if (!auth) return 'Falta FIREBASE_AUTH_EMULATOR_HOST: el seed solo corre contra el emulador.';
  if (env.GOOGLE_APPLICATION_CREDENTIALS) return 'Hay credenciales de producción (GOOGLE_APPLICATION_CREDENTIALS).';
  for (const host of [fs, auth]) {
    const nombre = host.replace(/:\d+$/, '');
    if (!LOCALES.has(nombre)) return `El emulador debe ser local y se indicó "${host}".`;
  }
  return null;
}

/** Documento users/{uid} en formato REST de Firestore (docs/03_modelo_de_datos.md). */
export function documentoUsuario(u, creadoEn) {
  const fields = {
    rol: { stringValue: u.rol },
    nombre: { stringValue: u.nombre },
    email: { stringValue: u.email },
    activo: { booleanValue: u.activo },
    creadoEn: { timestampValue: creadoEn },
  };
  if (u.rol === 'alumno') fields.alumnoId = { stringValue: u.uid };
  if (u.cursoSlug) fields.cursoSlug = { stringValue: u.cursoSlug };
  return { fields };
}

async function pedir(url, opciones = {}) {
  const r = await fetch(url, {
    ...opciones,
    headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json', ...opciones.headers },
  });
  if (!r.ok) throw new Error(`${opciones.method ?? 'GET'} ${url} → ${r.status} ${await r.text()}`);
  return r;
}

async function main() {
  const error = errorDeEntorno(process.env);
  if (error) {
    console.error(`✖ ${error} Abortado.`);
    process.exit(1);
  }
  const proyecto = JSON.parse(readFileSync('.firebaserc', 'utf8')).projects.default;
  const fs = `http://${process.env.FIRESTORE_EMULATOR_HOST}`;
  const auth = `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}`;

  try {
    await fetch(fs);
    await fetch(auth);
  } catch {
    console.error('✖ No hay emuladores corriendo. Ejecuta antes `npm run emulators` en otra terminal.');
    process.exit(1);
  }

  console.log(`seed: proyecto ${proyecto} (emuladores ${fs} y ${auth}). Borrando datos anteriores…`);
  await pedir(`${auth}/emulator/v1/projects/${proyecto}/accounts`, { method: 'DELETE' });
  await pedir(`${fs}/emulator/v1/projects/${proyecto}/databases/(default)/documents`, { method: 'DELETE' });

  const creadoEn = new Date().toISOString();
  for (const u of USUARIOS_DEMO) {
    await pedir(`${auth}/identitytoolkit.googleapis.com/v1/projects/${proyecto}/accounts`, {
      method: 'POST',
      body: JSON.stringify({ localId: u.uid, email: u.email, password: CONTRASENA_DEMO, displayName: u.nombre }),
    });
    await pedir(`${fs}/v1/projects/${proyecto}/databases/(default)/documents/users/${u.uid}`, {
      method: 'PATCH',
      body: JSON.stringify(documentoUsuario(u, creadoEn)),
    });
    console.log(`  ✓ ${u.rol.padEnd(7)} ${u.email}${u.activo ? '' : '  (inactivo)'}`);
  }

  const alumnos = USUARIOS_DEMO.filter((u) => u.rol === 'alumno');
  const docs = datosDemo(
    new Date(),
    alumnos.map((u) => u.uid),
  );
  alumnos.forEach((u, n) => {
    const ficha = fichaAlumno(u, n, new Date(creadoEn));
    docs[`alumnos/${u.uid}`] = ficha;
    // Lo que ve el docente (T-47).
    docs[`listaClase/${u.uid}`] = {
      nombres: ficha.nombres,
      apellidos: ficha.apellidos,
      grado: ficha.grado,
      activo: ficha.estado === 'activo',
    };
  });
  for (const [ruta, datos] of Object.entries(docs)) {
    await pedir(`${fs}/v1/projects/${proyecto}/databases/(default)/documents/${ruta}`, {
      method: 'PATCH',
      body: JSON.stringify({ fields: aCampos(datos) }),
    });
  }
  console.log(`  ✓ intranet: ${Object.keys(docs).length} documentos demo`);
  console.log(`seed: listo. Contraseña de todos los usuarios demo: ${CONTRASENA_DEMO}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((e) => {
    console.error('✖ seed falló:', e.message);
    process.exit(1);
  });
}
