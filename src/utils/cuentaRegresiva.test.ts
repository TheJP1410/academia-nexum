import { describe, expect, it } from 'vitest';
import { fechaLarga, tiempoRestante } from './cuentaRegresiva';

describe('tiempoRestante', () => {
  const ahora = Date.parse('2027-01-01T00:00:00-05:00');

  it('calcula días, horas, minutos y segundos', () => {
    expect(tiempoRestante('2027-01-03T03:04:05-05:00', ahora)).toEqual({
      dias: 2,
      horas: 3,
      minutos: 4,
      segundos: 5,
      terminado: false,
    });
  });

  it('con fecha pasada devuelve ceros, nunca negativos', () => {
    expect(tiempoRestante('2026-12-25T00:00:00-05:00', ahora)).toEqual({
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
      terminado: true,
    });
  });

  it('fecha inválida → null', () => {
    expect(tiempoRestante('no es fecha', ahora)).toBeNull();
  });
});

describe('fechaLarga', () => {
  it('formatea en español de Perú y hora de Lima', () => {
    expect(fechaLarga('2027-01-11T00:30:00-05:00')).toBe('11 de enero de 2027');
  });

  it('una fecha sin hora no se corre al día anterior', () => {
    expect(fechaLarga('2027-01-11')).toBe('11 de enero de 2027');
  });
});
