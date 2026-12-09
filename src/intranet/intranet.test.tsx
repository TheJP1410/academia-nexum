import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { convertir } from '../services/intranet';
import { TextoConFormulas } from './comunes';
import { diaLima, estadoPago, nota, porcentajeAsistencia, promedio, soles } from './formato';
import { aciertos, estadoSimulacro, segundosRestantes } from './simulacros';
import type { Simulacro } from './tipos';

const H = 3600_000;
const ahora = new Date('2027-01-20T15:00:00Z');
const sim = (cambios: Partial<Simulacro> = {}): Simulacro => ({
  id: 's',
  titulo: 'Simulacro demo',
  fecha: ahora,
  disponibleDesde: new Date(ahora.getTime() - H),
  disponibleHasta: new Date(ahora.getTime() + H),
  duracionMin: 30,
  resultadosPublicados: false,
  preguntas: [],
  ...cambios,
});

describe('estado del simulacro', () => {
  it('abierto dentro de la ventana; próximo y cerrado fuera', () => {
    expect(estadoSimulacro(sim(), null, ahora)).toBe('abierto');
    expect(estadoSimulacro(sim({ disponibleDesde: new Date(ahora.getTime() + H) }), null, ahora)).toBe('proximo');
    expect(estadoSimulacro(sim({ disponibleHasta: new Date(ahora.getTime() - 1) }), null, ahora)).toBe('cerrado');
  });

  it('con intento queda "rendido"; con resultados publicados, "resultados"', () => {
    const intento = { simulacroId: 's', respuestas: [], enviadoEn: ahora, corregido: false };
    expect(estadoSimulacro(sim(), intento, ahora)).toBe('rendido');
    expect(estadoSimulacro(sim({ resultadosPublicados: true }), null, ahora)).toBe('resultados');
  });

  it('el tiempo acaba con la duración o con el cierre de la ventana, lo que ocurra primero', () => {
    expect(segundosRestantes(sim(), ahora, ahora)).toBe(30 * 60);
    expect(segundosRestantes(sim({ duracionMin: 120 }), ahora, ahora)).toBe(3600);
    expect(segundosRestantes(sim(), new Date(ahora.getTime() - H), ahora)).toBe(0);
  });

  it('cuenta aciertos sin contar las no respondidas', () => {
    expect(aciertos([1, null, 3, 0], { respuestas: [1, 2, 3, 4], soluciones: [] })).toBe(2);
  });
});

describe('formatos', () => {
  it('una cuota pendiente con fecha pasada se muestra vencida', () => {
    expect(estadoPago({ estado: 'pendiente', vence: new Date(ahora.getTime() - 1) }, ahora)).toBe('vencido');
    expect(estadoPago({ estado: 'pendiente', vence: new Date(ahora.getTime() + H) }, ahora)).toBe('pendiente');
    expect(estadoPago({ estado: 'pagado', vence: new Date(0) }, ahora)).toBe('pagado');
  });

  it('asistencia: la tardanza cuenta como asistencia', () => {
    expect(porcentajeAsistencia(['presente', 'tardanza', 'falta', 'presente'])).toBe(75);
    expect(porcentajeAsistencia([])).toBeNull();
  });

  it('promedio con un decimal, soles y notas en formato peruano', () => {
    expect(promedio([15, 12.5, 18])).toBe(15.2);
    expect(promedio([])).toBeNull();
    expect(soles(300)).toMatch(/^S\/ 300\.00$/);
    expect(nota(12.5)).toBe('12.5');
  });

  it('el día se calcula en hora de Lima', () => {
    expect(diaLima(new Date('2027-01-05T03:00:00Z'))).toBe('2027-01-04');
  });
});

describe('convertir', () => {
  it('cambia los Timestamp por Date dentro de listas y mapas', () => {
    const ts = { toDate: () => new Date(0) };
    expect(convertir({ a: ts, b: [ts, 1], c: { d: ts } })).toEqual({
      a: new Date(0),
      b: [new Date(0), 1],
      c: { d: new Date(0) },
    });
  });
});

describe('TextoConFormulas', () => {
  it('renderiza con KaTeX solo lo que va entre $…$', () => {
    const { container } = render(<TextoConFormulas texto="Calcula $x^2$ si x = 3." />);
    expect(container.querySelectorAll('.katex')).toHaveLength(1);
    expect(screen.getByText(/Calcula/)).toBeInTheDocument();
    expect(screen.getByText(/si x = 3\./)).toBeInTheDocument();
  });
});
