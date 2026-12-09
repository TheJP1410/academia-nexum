import { describe, expect, it } from 'vitest';
import iconos from './iconos.json';

const fuentes = import.meta.glob<string>(['/src/**/*.{ts,tsx}', '!/src/**/*.test.*'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('fuente de íconos recortada', () => {
  it('incluye todos los íconos que usa el código (si falla: python scripts/subset-iconos.py)', () => {
    const disponibles = new Set(iconos);
    const usados = new Set<string>();
    for (const t of Object.values(fuentes)) {
      for (const m of t.matchAll(/\b(?:nombre|icono|iconoFinal)(?:=|:\s*)\{?\s*['"]([a-z0-9_]+)['"]/g))
        usados.add(m[1]!);
    }
    expect(usados.size).toBeGreaterThan(20);
    expect([...usados].filter((n) => !disponibles.has(n))).toEqual([]);
  });
});
