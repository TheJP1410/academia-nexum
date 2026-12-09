import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { rutaCompleta, rutasAdmin, rutasAlumno, rutasPublicas, ZONA_ADMIN, ZONA_ALUMNO } from '../rutas';
import { ZonaRutas } from './ZonaRutas';
import type { RutaInfo } from '../rutas';

function renderZona(rutas: RutaInfo[], url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <ZonaRutas rutas={rutas} />
    </MemoryRouter>,
  );
}

describe('ZonaRutas', () => {
  it.each(rutasPublicas.map((r) => [rutaCompleta('/', r), r.titulo]))('%s muestra "%s"', (url, titulo) => {
    renderZona(rutasPublicas, url);
    expect(screen.getByRole('heading', { level: 1, name: titulo })).toBeInTheDocument();
  });

  it('una ruta inexistente muestra la 404', () => {
    renderZona(rutasPublicas, '/no-existe');
    expect(screen.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument();
  });

  it('las rutas con parámetros muestran el parámetro', () => {
    renderZona(rutasPublicas, '/cursos/algebra');
    expect(screen.getByText('slug = algebra')).toBeInTheDocument();
  });

  it('cubre todas las rutas del documento 05 (9 públicas, 15 de alumno, 19 de admin)', () => {
    expect(rutasPublicas).toHaveLength(9);
    expect(rutasAlumno).toHaveLength(15);
    expect(rutasAdmin).toHaveLength(19);
  });

  it('arma las URLs completas por zona', () => {
    expect(rutaCompleta(ZONA_ALUMNO, { path: '', titulo: '', fase: 0 })).toBe('/intranet');
    expect(rutaCompleta(ZONA_ADMIN, { path: 'pagos', titulo: '', fase: 0 })).toBe('/admin/pagos');
  });
});
