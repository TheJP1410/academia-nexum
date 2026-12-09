import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import SilaboPage from './SilaboPage';

function renderEn(url: string) {
  const router = createMemoryRouter([{ path: '/cursos/:slug', element: <SilaboPage /> }], { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}

describe('SilaboPage', () => {
  it('muestra el curso, marca el activo y el temario próximamente', () => {
    renderEn('/cursos/geometria');
    expect(screen.getByRole('heading', { level: 1, name: /Geometría/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Geometría' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText(/Próximamente publicaremos el temario semana por semana de Geometría/)).toBeInTheDocument();
    expect(document.title).toBe('Sílabo de Geometría | NEXUM');
  });

  it('un slug inexistente muestra la 404', () => {
    renderEn('/cursos/xyz');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/no existe|404|no encontr/i);
  });
});
