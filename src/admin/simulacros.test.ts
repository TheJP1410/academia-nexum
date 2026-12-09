import { describe, expect, it } from 'vitest';
import { asignarPuestos, calcularRanking, corregir } from './simulacros';

describe('corregir', () => {
  it('calcula puntaje vigesimal, aciertos y notas por curso', () => {
    const c = corregir([0, 1, null, 3], [0, 2, 2, 3], ['algebra', 'algebra', 'geometria', 'geometria']);
    expect(c.aciertos).toBe(2);
    expect(c.puntaje).toBe(10);
    expect(c.aciertosPorCurso).toEqual({ algebra: 1, geometria: 1 });
    expect(c.notasPorCurso).toEqual({ algebra: 10, geometria: 10 });
  });
  it('en blanco no suma ni resta y redondea a un decimal', () => {
    const c = corregir([0, null, null], [0, 1, 2], ['algebra', 'algebra', 'algebra']);
    expect(c.puntaje).toBe(6.7);
  });
});

describe('ranking', () => {
  it('empates comparten puesto', () => {
    expect(asignarPuestos([{ valor: 15 }, { valor: 18 }, { valor: 15 }, { valor: 10 }]).map((f) => f.puesto)).toEqual([
      1, 2, 2, 4,
    ]);
  });
  it('promedia los simulacros corregidos y omite alumnos sin nombre (retirados)', () => {
    const nombres = new Map([
      ['a', 'Ana P.'],
      ['b', 'Beto Q.'],
    ]);
    const r = calcularRanking(
      [
        { alumnoId: 'a', puntaje: 12, corregido: true },
        { alumnoId: 'a', puntaje: 16, corregido: true },
        { alumnoId: 'b', puntaje: 18, corregido: true },
        { alumnoId: 'b', corregido: false },
        { alumnoId: 'x', puntaje: 20, corregido: true },
      ],
      nombres,
    );
    expect(r).toEqual([
      { alumnoId: 'b', nombreCorto: 'Beto Q.', promedio: 18, puesto: 1 },
      { alumnoId: 'a', nombreCorto: 'Ana P.', promedio: 14, puesto: 2 },
    ]);
  });
});
