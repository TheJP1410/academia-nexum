// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { buscarPendientes } from './check-pendientes.mjs';

let dir;
afterEach(() => dir && rmSync(dir, { recursive: true, force: true }));

function proyecto(archivos) {
  dir = mkdtempSync(join(tmpdir(), 'nexum-pend-'));
  for (const [ruta, texto] of Object.entries(archivos)) {
    const completo = join(dir, ruta);
    mkdirSync(join(completo, '..'), { recursive: true });
    writeFileSync(completo, texto);
  }
  return dir;
}

describe('buscarPendientes', () => {
  it('encuentra marcadores con su línea y descripción', () => {
    const r = buscarPendientes(
      proyecto({ 'content/contacto.ts': "export const a = 1;\nexport const tel = PENDIENTE('teléfono (Q-09)');\n" }),
    );
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ linea: 2, descripcion: 'teléfono (Q-09)' });
  });

  it('ignora la definición del marcador, los tests y el catálogo de desarrollo', () => {
    const r = buscarPendientes(
      proyecto({
        'content/pendiente.ts': "export function PENDIENTE(d) {} // PENDIENTE('x')",
        'content/algo.test.ts': "PENDIENTE('y')",
        'pages/dev/Catalogo.tsx': "PENDIENTE('z')",
      }),
    );
    expect(r).toHaveLength(0);
  });

  it('lee marcadores partidos en varias líneas con coma final', () => {
    const r = buscarPendientes(
      proyecto({
        'content/b.ts': "export const d = PENDIENTE(\n  'docentes (Q-08)',\n);\nexport const e = PENDIENTE('otro');\n",
      }),
    );
    expect(r.map((p) => p.descripcion)).toEqual(['docentes (Q-08)', 'otro']);
  });

  it('pasa cuando no hay marcadores', () => {
    expect(buscarPendientes(proyecto({ 'a.ts': 'export const nombre = "NEXUM";' }))).toEqual([]);
  });
});
