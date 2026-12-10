import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import SilaboPage from './SilaboPage';

function renderEn(url: string) {
  const router = createMemoryRouter([{ path: '/cursos/:slug', element: <SilaboPage /> }], { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}

describe('SilaboPage', () => {
  it('muestra el curso, marca el activo y muestra el temario del PDF', () => {
    renderEn('/cursos/geometria');
    expect(screen.getByRole('heading', { level: 1, name: /Geometría/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Geometría' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { level: 3, name: /Semana 8\s*Geometría del espacio/ })).toBeInTheDocument();
    expect(screen.getByText('18 temas en 8 semanas')).toBeInTheDocument();
    expect(screen.queryByText(/Próximamente/)).not.toBeInTheDocument();
    expect(document.title).toBe('Sílabo de Geometría | NEXUM');
  });

  it('un slug inexistente muestra la 404', () => {
    renderEn('/cursos/xyz');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/no existe|404|no encontr/i);
  });
});
