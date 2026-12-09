import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import LandingPage from './LandingPage';

function renderLanding() {
  const router = createMemoryRouter([{ path: '*', element: <LandingPage /> }], { initialEntries: ['/'] });
  return render(<RouterProvider router={router} />);
}

describe('LandingPage', () => {
  it('tiene todas las secciones con ancla', () => {
    const { container } = renderLanding();
    const ids = [
      'inicio',
      'dirigido',
      'nosotros',
      'cursos',
      'metodologia',
      'horarios',
      'docentes',
      'universidades',
      'material',
      'pagos',
      'noticias',
      'preguntas',
      'contacto',
    ];
    for (const id of ids) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it('Matricúlate lleva a /matricula y cada curso a su sílabo', () => {
    renderLanding();
    for (const l of screen.getAllByRole('link', { name: /Matricúlate/ }))
      expect(l).toHaveAttribute('href', '/matricula');
    const cursos = screen.getByRole('region', { name: 'Cursos del ciclo' });
    const enlaces = within(cursos).getAllByRole('link', { name: /Ver sílabo/ });
    expect(enlaces.map((a) => a.getAttribute('href'))).toEqual([
      '/cursos/algebra',
      '/cursos/aritmetica',
      '/cursos/geometria',
      '/cursos/trigonometria',
    ]);
  });

  it('los datos no confirmados se ven como [Pendiente: …]', () => {
    renderLanding();
    expect(screen.getByText(/\[Pendiente: fecha y hora de inicio del ciclo/)).toBeInTheDocument();
    expect(screen.getByText(/\[Pendiente: teléfono de contacto/)).toBeInTheDocument();
    expect(screen.getByText(/\[Pendiente: docentes/)).toBeInTheDocument();
    // Con la fecha pendiente, la cuenta regresiva no muestra números.
    expect(within(screen.getByRole('timer')).getAllByText('--')).toHaveLength(4);
  });

  it('no incluye secciones prohibidas (C-14) ni datos inventados del prototipo', () => {
    const { container } = renderLanding();
    const texto = container.textContent ?? '';
    for (const prohibido of [
      /precio/i,
      /beca/i,
      /descuento/i,
      /testimonio/i,
      /whatsapp/i,
      /clase de prueba/i,
      /984 312 650/,
      /informes@nexum/,
    ]) {
      expect(texto).not.toMatch(prohibido);
    }
    expect(container.querySelector('img[src*="googleusercontent"]')).toBeNull();
  });
});
