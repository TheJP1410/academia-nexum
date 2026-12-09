import { describe, expect, it } from 'vitest';
import { esPendiente, PENDIENTE, textoPendiente } from './pendiente';

describe('PENDIENTE', () => {
  it('crea un marcador reconocible', () => {
    const p = PENDIENTE('teléfono de contacto');
    expect(esPendiente(p)).toBe(true);
    expect(textoPendiente(p)).toBe('[Pendiente: teléfono de contacto]');
  });

  it('no confunde datos reales con marcadores', () => {
    expect(esPendiente('NEXUM')).toBe(false);
    expect(esPendiente(null)).toBe(false);
    expect(esPendiente({ descripcion: 'x' })).toBe(false);
  });

  it('es inmutable', () => {
    expect(Object.isFrozen(PENDIENTE('x'))).toBe(true);
  });
});
