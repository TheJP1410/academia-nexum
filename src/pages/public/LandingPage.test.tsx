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

  it('ya no quedan datos pendientes y muestra los confirmados (Q-04 a Q-09)', () => {
    const { container } = renderLanding();
    expect(container.querySelector('[data-pendiente]')).toBeNull();
    expect(screen.getByText('nexum.academia.10@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('Trigonometría (teoría)', { selector: 'dd' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Percy Saul Mendoza Oscanoa' })).toBeInTheDocument();
  });

  it('muestra los datos confirmados de contacto, horario y clases (Q-01, Q-06, Q-09)', () => {
    renderLanding();
    expect(screen.getByText('999 286 799 / 995 850 422 (también WhatsApp)')).toBeInTheDocument();
    expect(screen.getByText(/De lunes a viernes, de 9:00 a\. m\. a 2:00 p\. m\./)).toBeInTheDocument();
    expect(screen.getAllByText(/Google Meet/).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /4 de enero de 2027/ })).toBeInTheDocument();
  });

  it('no incluye secciones prohibidas (C-14) ni datos inventados del prototipo', () => {
    const { container } = renderLanding();
    const texto = container.textContent ?? '';
    for (const prohibido of [
      /precio/i,
      /descuento/i,
      /testimonio/i,
      /clase de prueba/i,
      /984 312 650/,
      /informes@nexum/,
    ]) {
      expect(texto).not.toMatch(prohibido);
    }
    expect(container.querySelector('img[src*="googleusercontent"]')).toBeNull();
    // Excepción a C-14 (T-46): el concurso de becas y el Instagram sí van.
    expect(screen.getByRole('heading', { level: 2, name: 'Concurso de becas' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Inscríbete gratis/ })).toHaveAttribute(
      'href',
      'https://forms.gle/f9SHyxqTyP4TRXEJ8',
    );
    // C-14 prohíbe el botón flotante de WhatsApp (mencionar que el número tiene WhatsApp sí está permitido, Q-09).
    expect(container.querySelector('a[href*="wa.me"], a[href*="whatsapp.com"]')).toBeNull();
  });
});
