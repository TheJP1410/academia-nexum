// Prerender de la landing (PD-22, T-39). Se ejecuta en `npm run build`, después de `vite build`.
// - dist/app.html: la página vacía de siempre; Hosting la sirve para todas las rutas (firebase.json).
// - dist/index.html: la misma página con el HTML de la landing ya dibujado dentro de #root (React lo hidrata).
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const ssr = 'dist-prerender/prerender.js';
const { htmlLanding } = await import(pathToFileURL(ssr).href);
const html = await htmlLanding();
if (!html.includes('id="inicio-titulo"')) throw new Error('El prerender no generó el hero de la landing');

const base = await readFile('dist/index.html', 'utf8');
const marcador = '<div id="root"></div>';
if (!base.includes(marcador)) throw new Error('No se encontró <div id="root"></div> en dist/index.html');

await writeFile('dist/app.html', base);
await writeFile('dist/index.html', base.replace(marcador, `<div id="root">${html}</div>`));
await rm('dist-prerender', { recursive: true, force: true });
console.log(`Prerender de la landing: ${(html.length / 1024).toFixed(1)} KB de HTML`);
