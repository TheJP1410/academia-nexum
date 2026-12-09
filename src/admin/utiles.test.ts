import { describe, expect, it } from 'vitest';
import { aCsv, extraerYoutubeId, leerNota, leerSemanas, leerTabla, nombreCorto } from './utiles';

describe('utilidades del panel', () => {
  it('extrae el id de YouTube de varios formatos', () => {
    for (const u of [
      'https://youtu.be/dQw4w9WgXcQ',
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10',
      'https://www.youtube.com/embed/dQw4w9WgXcQ',
      'https://www.youtube.com/live/dQw4w9WgXcQ',
      'dQw4w9WgXcQ',
    ])
      expect(extraerYoutubeId(u)).toBe('dQw4w9WgXcQ');
    expect(extraerYoutubeId('https://vimeo.com/123')).toBeNull();
  });
  it('lee CSV con ; y pegado de Excel con tabulaciones', () => {
    expect(leerTabla('dni;nota\n12345678;15,5\n')).toEqual([
      ['dni', 'nota'],
      ['12345678', '15,5'],
    ]);
    expect(leerTabla('12345678\t18\r\n87654321\t9')).toEqual([
      ['12345678', '18'],
      ['87654321', '9'],
    ]);
    expect(leerTabla('"Pérez, Ana",12')).toEqual([['Pérez, Ana', '12']]);
  });
  it('valida notas de 0 a 20 con coma o punto', () => {
    expect(leerNota('15,5')).toBe(15.5);
    expect(leerNota('20')).toBe(20);
    expect(leerNota('21')).toBeNull();
    expect(leerNota('abc')).toBeNull();
  });
  it('nombre corto y CSV a prueba de fórmulas', () => {
    expect(nombreCorto('Ana María', 'Pérez Soto')).toBe('Ana P.');
    expect(aCsv([['=1+1', 'ok']])).toContain("'=1+1");
    expect(aCsv([['a', 'b;c', 15.5]])).toBe('﻿a;"b;c";15.5');
  });
  it('lee el temario por semanas', () => {
    expect(leerSemanas('Semana 1: Conjuntos — unión; intersección')).toEqual([
      { n: 1, titulo: 'Conjuntos', temas: ['unión', 'intersección'] },
    ]);
    expect(typeof leerSemanas('cualquier cosa')).toBe('string');
  });
});
