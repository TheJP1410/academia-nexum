#!/usr/bin/env node
/**
 * Lista los marcadores PENDIENTE("...") que quedan en src/ y termina con
 * código 1 si hay alguno. Se usa antes del despliegue (regla R2, fase 9).
 *
 *   npm run check:pendientes
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const EXTENSIONES = ['.ts', '.tsx', '.js', '.jsx', '.json', '.md'];
// No cuentan como datos pendientes: la definición del marcador, los tests y el
// catálogo de componentes (solo desarrollo; no entra al build de producción).
const EXCLUIR = [/[\\/]content[\\/]pendiente\.ts$/, /\.test\.[cm]?[jt]sx?$/, /[\\/]pages[\\/]dev[\\/]/];
// Admite el marcador partido en varias líneas y con coma final (como lo deja Prettier).
const PATRON = /\bPENDIENTE\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1\s*,?\s*\)/g;

function listarArchivos(dir) {
  const salida = [];
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) salida.push(...listarArchivos(ruta));
    else if (EXTENSIONES.some((e) => ruta.endsWith(e))) salida.push(ruta);
  }
  return salida;
}

/** Devuelve [{ archivo, linea, descripcion }] para cada marcador en `dir`. */
export function buscarPendientes(dir) {
  const encontrados = [];
  for (const archivo of listarArchivos(dir)) {
    if (EXCLUIR.some((re) => re.test(archivo))) continue;
    const texto = readFileSync(archivo, 'utf8');
    for (const m of texto.matchAll(PATRON)) {
      const linea = texto.slice(0, m.index).split('\n').length;
      encontrados.push({ archivo: relative(process.cwd(), archivo).split(sep).join('/'), linea, descripcion: m[2] });
    }
  }
  return encontrados;
}

const esPrincipal = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (esPrincipal) {
  const raiz = join(fileURLToPath(new URL('..', import.meta.url)), 'src');
  const pendientes = buscarPendientes(raiz);
  if (pendientes.length === 0) {
    console.log('✔ No quedan marcadores PENDIENTE en src/.');
  } else {
    console.error(`✖ Quedan ${pendientes.length} dato(s) pendiente(s). No se puede desplegar:\n`);
    for (const p of pendientes) console.error(`  ${p.archivo}:${p.linea}  →  ${p.descripcion}`);
    console.error('\nResuélvelos y regístralos en docs/DECISIONES.md y docs/PENDIENTES.md.');
    process.exit(1);
  }
}
