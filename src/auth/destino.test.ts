import { describe, expect, it } from 'vitest';
import { destinoTrasLogin, inicioSegunRol } from './destino';

describe('destino después del login', () => {
  it('cada rol va a su zona', () => {
    expect(inicioSegunRol('alumno')).toBe('/intranet');
    expect(inicioSegunRol('admin')).toBe('/admin');
    expect(inicioSegunRol('docente')).toBe('/docente');
  });

  it('un docente nunca es enviado a /admin ni a /intranet', () => {
    expect(destinoTrasLogin('docente', '/docente/notas')).toBe('/docente/notas');
    expect(destinoTrasLogin('docente', '/admin/alumnos')).toBe('/docente');
    expect(destinoTrasLogin('docente', '/intranet')).toBe('/docente');
  });

  it('respeta la ruta pedida dentro de la zona del rol', () => {
    expect(destinoTrasLogin('alumno', '/intranet/notas')).toBe('/intranet/notas');
    expect(destinoTrasLogin('admin', '/admin/matriculas?x=1')).toBe('/admin/matriculas?x=1');
  });

  it('un alumno nunca es enviado a /admin', () => {
    expect(destinoTrasLogin('alumno', '/admin/alumnos')).toBe('/intranet');
  });

  it('rechaza redirecciones externas o raras', () => {
    for (const malo of ['//evil.test', 'https://evil.test', '/intranetx', '/\\evil.test', 'intranet/notas', null, ''])
      expect(destinoTrasLogin('alumno', malo)).toBe('/intranet');
  });
});
